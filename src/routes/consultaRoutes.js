const express = require('express');
const consultaController = require('../controllers/consultaController');
const {
  createConsultaSchema,
  consultaIdParamSchema,
} = require('../schemas/consultaSchema');

const router = express.Router();

// GET /consultas - lista todas as consultas
router.get('/', consultaController.listAll);

// GET /consultas/:id - valida o :id antes de chegar no controller
router.get(
  '/:id',
  (req, res, next) => {
    try {
      req.params = consultaIdParamSchema.parse(req.params);
      next();
    } catch (error) {
      return res.status(400).json({
        erro: 'Parâmetro de URL inválido',
        detalhes: error.issues.map((issue) => issue.message),
      });
    }
  },
  consultaController.getById
);

// POST /consultas - valida o corpo da requisição antes de chegar no controller
router.post(
  '/',
  (req, res, next) => {
    try {
      req.body = createConsultaSchema.parse(req.body);
      next();
    } catch (error) {
      return res.status(400).json({
        erro: 'Dados inválidos',
        detalhes: error.issues.map((issue) => issue.message),
      });
    }
  },
  consultaController.create
);

module.exports = router;
