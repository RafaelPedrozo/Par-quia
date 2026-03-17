const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventoController');
const { authRequired } = require('../middlewares/authMiddleware');

router.get('/', eventoController.listarEventosPublicos);
router.post('/', authRequired(['ADMIN', 'ORGANIZADOR']), eventoController.criarEvento);

module.exports = router;
