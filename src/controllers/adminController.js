const pool = require('../config/db');
const { Parser } = require('json2csv');

exports.resumoInscricoes = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT e.id, e.titulo,
              COUNT(i.id) AS total_inscritos,
              e.vagas_totais,
              e.vagas_disponiveis
       FROM eventos e
       LEFT JOIN inscricoes i ON i.evento_id = e.id AND i.status = 'ATIVA'
       GROUP BY e.id, e.titulo, e.vagas_totais, e.vagas_disponiveis
       ORDER BY e.data_evento ASC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.listaParticipantesPorEvento = async (req, res, next) => {
  try {
    const { eventoId } = req.params;
    const [rows] = await pool.query(
      `SELECT p.nome, p.email, p.telefone, i.data_inscricao
       FROM inscricoes i
       JOIN participantes p ON p.id = i.participante_id
       WHERE i.evento_id = ? AND i.status = 'ATIVA'
       ORDER BY i.data_inscricao DESC`,
      [eventoId]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.exportarInscricoesCSV = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT e.titulo AS evento,
              p.nome AS participante,
              p.email,
              p.telefone,
              i.data_inscricao
       FROM inscricoes i
       JOIN eventos e ON e.id = i.evento_id
       JOIN participantes p ON p.id = i.participante_id
       ORDER BY e.data_evento, i.data_inscricao`
    );

    const parser = new Parser({
      fields: ['evento', 'participante', 'email', 'telefone', 'data_inscricao']
    });
    const csv = parser.parse(rows);

    res.header('Content-Type', 'text/csv');
    res.attachment('inscricoes.csv');
    res.send(csv);
  } catch (err) {
    next(err);
  }
};

