const pool = require('../config/db');

exports.listarEventosPublicos = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, titulo, descricao, data_evento, local_evento, vagas_disponiveis ' +
      'FROM eventos WHERE data_evento >= NOW() ORDER BY data_evento ASC'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.criarEvento = async (req, res, next) => {
  try {
    const { titulo, descricao, data_evento, local_evento, vagas_totais } = req.body;

    if (!titulo || !data_evento || !vagas_totais) {
      return res.status(400).json({ message: 'Título, data e vagas são obrigatórios' });
    }

    const [result] = await pool.query(
      'INSERT INTO eventos (titulo, descricao, data_evento, local_evento, vagas_totais, vagas_disponiveis, created_by) ' +
      'VALUES (?, ?, ?, ?, ?, ?, ?)',
      [titulo, descricao || null, data_evento, local_evento || null, vagas_totais, vagas_totais, req.user.id]
    );

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    next(err);
  }
};

