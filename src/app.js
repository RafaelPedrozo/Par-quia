const express = require('express');
const cors = require('cors');
const path = require('path');
const { errorHandler } = require('./middlewares/errorHandler');

const authRoutes = require('./routes/authRoutes');
const eventoRoutes = require('./routes/eventoRoutes');
const inscricaoRoutes = require('./routes/inscricaoRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Arquivos estáticos do frontend
app.use(express.static(path.join(__dirname, '../../frontend/public')));
app.use('/assets', express.static(path.join(__dirname, '../../frontend/assets')));

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/eventos', eventoRoutes);
app.use('/api/inscricoes', inscricaoRoutes);
app.use('/api/admin', adminRoutes);

// Tratamento de erros
app.use(errorHandler);

module.exports = app;

