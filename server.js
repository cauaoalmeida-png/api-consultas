const express = require('express');
const consultaRoutes = require('./src/routes/consultaRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ mensagem: 'Sistema de Agendamento Médico Ativo' });
});

app.use('/consultas', consultaRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
