// Base de dados em memória
const consultas = [
  {
    id: 1,
    paciente: 'Maria Souza',
    medico: 'Dr. Carlos Andrade',
    especialidade: 'Cardiologia',
  },
  {
    id: 2,
    paciente: 'João Lima',
    medico: 'Dra. Fernanda Costa',
    especialidade: 'Ortopedia',
  },
];

// GET /consultas
function listAll(req, res) {
  res.status(200).json(consultas);
}

// GET /consultas/:id
function getById(req, res) {
  const id = Number(req.params.id);
  const consulta = consultas.find((c) => c.id === id);

  if (!consulta) {
    return res.status(404).json({ erro: 'Consulta não encontrada' });
  }

  res.status(200).json(consulta);
}

// POST /consultas
function create(req, res) {
  const { id, paciente, medico, especialidade } = req.body;

  const novaConsulta = { id, paciente, medico, especialidade };
  consultas.push(novaConsulta);

  res.status(201).json({
    mensagem: 'Consulta agendada com sucesso',
    consulta: novaConsulta,
  });
}

module.exports = {
  listAll,
  getById,
  create,
};
