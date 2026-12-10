require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/database');

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/api/fornecedores', require('./routes/fornecedorRoutes'));
app.use('/api/produtos', require('./routes/produtoRoutes'));
app.use('/api', require('./routes/associacaoRoutes'));
app.get('/', (req, res) => res.send('API do Sistema de Controle de Estoque'));
app.use((req, res) => res.status(404).json({ mensagem: 'Rota não encontrada.' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
