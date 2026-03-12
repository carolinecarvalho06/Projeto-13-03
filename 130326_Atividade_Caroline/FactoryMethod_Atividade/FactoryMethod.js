// Adotando FactoryMethod: seleção de pessoas (administrativo, aluno, professor, publico)

// Classe base
class Pessoa {
    constructor(nome, cargo) {
        this.nome = nome;
        this.cargo = cargo;
    }

    mostrar(){
        console.log(`Nome: ${this.nome}, Cargo: ${this.cargo}`);
    }
}

// Fabrica base
class FabricaPessoa {
    criarPessoa(nome, cargo) {
        throw new Error("Este método deve ser implementado!");
    }
}

//Fabrica Concreta
class FabricaAdministrativo extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Administrativo");
    }
}

class FabricaAluno extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Aluno");
    }
}

class FabricaProfessor extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Professor");
    }
}

class FabricaPublico extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Público");
    }
}

// Cliente
const fabricaAdmin = new FabricaAdministrativo();
const admin = fabricaAdmin.criarPessoa("Renan", "Administrativo");
admin.mostrar();

const fabricaAluno = new FabricaAluno();
const aluno = fabricaAluno.criarPessoa("Caroline", "Aluno");
aluno.mostrar();

const fabricaProfessor = new FabricaProfessor();
const professor = fabricaProfessor.criarPessoa("Vinicius", "Professor");
professor.mostrar();

const fabricaPublico = new FabricaPublico();
const publico = fabricaPublico.criarPessoa("Maria", "Público");
publico.mostrar();