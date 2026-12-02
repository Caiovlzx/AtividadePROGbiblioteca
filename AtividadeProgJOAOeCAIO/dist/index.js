"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Biblioteca_1 = require("./classes/Biblioteca");
const Usuario_1 = require("./classes/Usuario");
const Livro_1 = require("./classes/Livro");
const DVD_1 = require("./classes/DVD");
const Periodico_1 = require("./classes/Periodico");
const Equipamento_1 = require("./classes/Equipamento");
const ItemIndisponivelException_1 = require("./excecoes/ItemIndisponivelException");
const UsuarioBloqueadoException_1 = require("./excecoes/UsuarioBloqueadoException");
const ItemNaoEncontradoException_1 = require("./excecoes/ItemNaoEncontradoException");
const UsuarioNaoEncontradoException_1 = require("./excecoes/UsuarioNaoEncontradoException");
function testarEmprestimo(descricao, b, matricula, codigo) {
    console.log(` ${descricao}`);
    try {
        const e = b.emprestar(matricula, codigo);
        console.log(`Emprestado: ${e.item.getTitulo()} para ${e.usuario.nome}`);
        console.log(`Prazo: ${e.item.prazoEmprestimoDias()} dia(s) - devolver até ${e.dataPrevista.toLocaleDateString("pt-BR")}`);
    }
    catch (erro) {
        if (erro instanceof ItemIndisponivelException_1.ItemIndisponivelException)
            console.log(`Erro (item indisponível): ${erro.message}`);
        else if (erro instanceof UsuarioBloqueadoException_1.UsuarioBloqueadoException)
            console.log(`Erro (usuário bloqueado): ${erro.message}`);
        else if (erro instanceof ItemNaoEncontradoException_1.ItemNaoEncontradoException)
            console.log(`Erro (item não encontrado): ${erro.message}`);
        else if (erro instanceof UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException)
            console.log(`Erro (usuário não encontrado): ${erro.message}`);
        else
            throw erro;
    }
}
function testarDevolucao(descricao, b, codigo) {
    console.log(` ${descricao}`);
    try {
        b.devolver(codigo);
        console.log("Devolvido com sucesso.");
    }
    catch (erro) {
        if (erro instanceof ItemNaoEncontradoException_1.ItemNaoEncontradoException)
            console.log(`Erro (item não encontrado): ${erro.message}`);
        else
            throw erro;
    }
}
function mostrarDisponiveis(b) {
    console.log("Itens disponíveis:");
    for (const item of b.itensDisponiveis()) {
        console.log(`  ${item.getCodigo()} - ${item.getTitulo()}`);
    }
}
const biblioteca = new Biblioteca_1.Biblioteca();
biblioteca.cadastrarItem(new Livro_1.Livro("L1", "Programação Orientada a Objetos"));
biblioteca.cadastrarItem(new Livro_1.Livro("L2", "Engenharia de Software"));
biblioteca.cadastrarItem(new DVD_1.DVD("D1", "Algoritmos em Ação"));
biblioteca.cadastrarItem(new DVD_1.DVD("D2", "Banco de Dados na Prática"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P1", "Revista Computação Brasil"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P2", "Jornal de Tecnologia"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E1", "Calculadora Científica"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E2", "Calculadora Financeira"));
const maria = new Usuario_1.Usuario("2024-003", "Maria");
maria.bloquear();
biblioteca.cadastrarUsuario(new Usuario_1.Usuario("2024-001", "Ana"));
biblioteca.cadastrarUsuario(new Usuario_1.Usuario("2024-002", "Pedro"));
biblioteca.cadastrarUsuario(maria);
mostrarDisponiveis(biblioteca);
testarEmprestimo("Empréstimo 1: livro", biblioteca, "2024-001", "L1");
testarEmprestimo("Empréstimo 2: DVD", biblioteca, "2024-002", "D1");
testarEmprestimo("Empréstimo 3: equipamento", biblioteca, "2024-001", "E1");
mostrarDisponiveis(biblioteca);
testarEmprestimo("Erro: item já emprestado", biblioteca, "2024-002", "L1");
testarEmprestimo("Erro: matrícula inexistente", biblioteca, "2024-123", "L2");
testarEmprestimo("Erro: usuário bloqueado", biblioteca, "2024-003", "L2");
testarEmprestimo("Erro: código inexistente", biblioteca, "2024-001", "X9");
testarDevolucao("Devolução 1: livro", biblioteca, "L1");
testarDevolucao("Devolução 2: equipamento", biblioteca, "E1");
mostrarDisponiveis(biblioteca);
//# sourceMappingURL=index.js.map