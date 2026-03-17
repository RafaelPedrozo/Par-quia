const express = require('express');
const router = express.Router();
const inscricaoController = require('../controllers/inscricaoController');

router.post('/', inscricaoController.inscrever);

module.exports = router;
