const Consulta = require('../models/Consulta');

exports.exibirFormulario = (req, res) => {
    res.render('agendarConsulta');
};

exports.salvarConsulta = (req, res) => {

    const {
        nomePaciente,
        nomeMedico,
        dataConsulta,
        horaConsulta
    } = req.body;

    const novaConsulta = new Consulta(
        Date.now(),
        nomePaciente,
        nomeMedico,
        dataConsulta,
        horaConsulta
    );

    novaConsulta.salvar();

    res.redirect('/consultas');
};

exports.listarConsultas = (req, res) => {

    const consultas = Consulta.listarTodas();

    res.render('listarConsultas', {
        consultas
    });
};