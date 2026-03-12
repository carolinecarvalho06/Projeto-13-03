// Adotando Builder: Criar os objetos (administrativo, aluno, professor, publico) com as caracteristicas: nome, cargo, matricula, horaEntrada, horaSaida

// Classe principal
class Funcionario {
    constructor(nome, cargo, matricula, horaEntrada, horaSaida) {
        this.nome = nome;
        this.cargo = cargo;
        this.matricula = matricula;
        this.horaEntrada = horaEntrada;
        this.horaSaida = horaSaida;
    }

    mostrar(){
        console.log(`Nome: ${this.nome}`);
        console.log(`Cargo: ${this.cargo}`);
        console.log(`Matricula: ${this.matricula}`);
        console.log(`Hora de Entrada: ${this.horaEntrada}`);
        console.log(`Hora de Saida: ${this.horaSaida}`);
    }
}

// Builder
class FuncionarioBuilder {
    constructor() {
        this.nome = null;
        this.cargo = null;
        this.matricula = null;
        this.horaEntrada = null;
        this.horaSaida = null;
    }

    addNome(nome) {
        this.nome = nome;
        return this;
    }
    addCargo(cargo) {
        this.cargo = cargo;
        return this;
    }
    addMatricula(matricula) {
        this.matricula = matricula;
        return this;
    }
    addHoraEntrada(horaEntrada) {
        this.horaEntrada = horaEntrada;
        return this;
    }
    addHoraSaida(horaSaida) {
        this.horaSaida = horaSaida;
        return this;
    }

    construir() {
        return new Funcionario(this.nome, this.cargo, this.matricula, this.horaEntrada, this.horaSaida);
    }
}

// Cliente
const aluno = new FuncionarioBuilder()
    .addNome("Caroline")
    .addCargo("Aluno")
    .addMatricula("12345")
    .addHoraEntrada("07:40")
    .addHoraSaida("13:00")
    .construir();

const professor = new FuncionarioBuilder()
    .addNome("Vinicius")
    .addCargo("Professor")
    .addMatricula("67890")
    .addHoraEntrada("07:40")
    .addHoraSaida("13:00")
    .construir();

const administrativo = new FuncionarioBuilder()
    .addNome("Renan")
    .addCargo("Administrativo")
    .addMatricula("54321")
    .addHoraEntrada("07:40")
    .addHoraSaida("13:00")
    .construir();

const publico = new FuncionarioBuilder()
    .addNome("Maria")
    .addCargo("Publico")
    .addMatricula("98765")
    .addHoraEntrada("07:40")
    .addHoraSaida("13:00")
    .construir();

const funcionarios = [aluno, professor, administrativo, publico];

funcionarios.forEach(funcionario => {
    funcionario.mostrar();
});