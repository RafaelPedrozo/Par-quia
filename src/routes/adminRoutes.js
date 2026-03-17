const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authRequired } = require('../middlewares/authMiddleware');

router.get('/inscricoes/resumo', authRequired(['ADMIN', 'ORGANIZADOR']), adminController.resumoInscricoes);
router.get('/inscricoes/evento/:eventoId', authRequired(['ADMIN', 'ORGANIZADOR']), adminController.listaParticipantesPorEvento);
router.get('/inscricoes/export/csv', authRequired(['ADMIN', 'ORGANIZADOR']), adminController.exportarInscricoesCSV);

module.exports = router;
