const express = require('express');
const router = express.Router();

const consultaController = require('../controllers/consultaController');

// Rota principal -> mostra a tabela de consultas
router.get('/', consultaController.listarConsultas);

// Formulário para cadastrar nova consulta
router.get(
    '/consultas/novo',
    consultaController.exibirFormulario
);

// Salvar consulta
router.post(
    '/consultas/salvar',
    consultaController.salvarConsulta
);

// Listar consultas
router.get(
    '/consultas',
    consultaController.listarConsultas
);

module.exports = router;