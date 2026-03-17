const pool = require('../config/db');

exports.inscrever = async (req, res, next) => {
  const conn = await pool.getConnection();
  try {
    const { evento_id, nome, email, telefone } = req.body;

    if (!evento_id || !nome || !email) {
      conn.release();
      return res.status(400).json({ message: 'Evento, nome e e-mail são obrigatórios' });
    }

    await conn.beginTransaction();

    const [eventos] = await conn.query(
      'SELECT vagas_disponiveis FROM eventos WHERE id = ? FOR UPDATE',
      [evento_id]
    );
    if (!eventos.length) {
      await conn.rollback();
      conn.release();
      return res.status(404).json({ message: 'Evento não encontrado' });
    }

    if (eventos[0].vagas_disponiveis <= 0) {
      await conn.rollback();
      conn.release();
      return res.status(400).json({ message: 'Não há vagas disponíveis para este evento' });
    }

    const [pRows] = await conn.query('SELECT id FROM participantes WHERE email = ?', [email]);
    let participanteId;
    if (pRows.length) {
      participanteId = pRows[0].id;
      await conn.query(
        'UPDATE participantes SET nome = ?, telefone = ? WHERE id = ?',
        [nome, telefone || null, participanteId]
      );
    } else {
      const [pRes] = await conn.query(
        'INSERT INTO participantes (nome, email, telefone) VALUES (?, ?, ?)',
        [nome, email, telefone || null]
      );
      participanteId = pRes.insertId;
    }

    await conn.query(
      'INSERT INTO inscricoes (evento_id, participante_id) VALUES (?, ?)',
      [evento_id, participanteId]
    );

    await conn.query(
      'UPDATE eventos SET vagas_disponiveis = vagas_disponiveis - 1 WHERE id = ?',
      [evento_id]
    );

    await conn.commit();
    conn.release();
    res.status(201).json({ message: 'Inscrição realizada com sucesso' });
  } catch (err) {
    await conn.rollback();
    conn.release();
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Você já está inscrito neste evento' });
    }
    next(err);
  }
};

