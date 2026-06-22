const consultas = [];

class Consulta {
    constructor(id, nomePaciente, nomeMedico, dataConsulta, horaConsulta) {
        this.id = id;
        this.nomePaciente = nomePaciente;
        this.nomeMedico = nomeMedico;
        this.dataConsulta = dataConsulta;
        this.horaConsulta = horaConsulta;
    }

    salvar() {
        consultas.push(this);
    }

    static listarTodas() {
        return consultas;
    }
}

module.exports = Consulta;