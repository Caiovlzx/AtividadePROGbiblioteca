import { Biblioteca } from "./classes/Biblioteca";
import { Usuario } from "./classes/Usuario";
import { Livro } from "./classes/Livro";
import { DVD } from "./classes/DVD";
import { Periodico } from "./classes/Periodico";
import { Equipamento } from "./classes/Equipamento";
import { ItemIndisponivelException } from "./excecoes/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "./excecoes/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "./excecoes/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "./excecoes/UsuarioNaoEncontradoException";

function testarEmprestimo(descricao: string, b: Biblioteca, matricula: string, codigo: string): void {
    console.log(` ${descricao}`);
    try {
        const e = b.emprestar(matricula, codigo);
        console.log(`Emprestado: ${e.item.getTitulo()} para ${e.usuario.nome}`);
        console.log(`Prazo: ${e.item.prazoEmprestimoDias()} dia(s) - devolver até ${e.dataPrevista.toLocaleDateString("pt-BR")}`);
    } catch (erro) {
        if (erro instanceof ItemIndisponivelException) console.log(`Erro (item indisponível): ${erro.message}`);
        else if (erro instanceof UsuarioBloqueadoException) console.log(`Erro (usuário bloqueado): ${erro.message}`);
        else if (erro instanceof ItemNaoEncontradoException) console.log(`Erro (item não encontrado): ${erro.message}`);
        else if (erro instanceof UsuarioNaoEncontradoException) console.log(`Erro (usuário não encontrado): ${erro.message}`);
        else throw erro;
    }
}

function testarDevolucao(descricao: string, b: Biblioteca, codigo: string): void {
    console.log(` ${descricao}`);
    try {
        b.devolver(codigo);
        console.log("Devolvido com sucesso.");
    } catch (erro) {
        if (erro instanceof ItemNaoEncontradoException) console.log(`Erro (item não encontrado): ${erro.message}`);
        else throw erro;
    }
}

function mostrarDisponiveis(b: Biblioteca): void {
    console.log("Itens disponíveis:");
    for (const item of b.itensDisponiveis()) {
        console.log(`  ${item.getCodigo()} - ${item.getTitulo()}`);
    }
}

const biblioteca = new Biblioteca();

biblioteca.cadastrarItem(new Livro("L1", "Programação Orientada a Objetos"));
biblioteca.cadastrarItem(new Livro("L2", "Engenharia de Software"));
biblioteca.cadastrarItem(new DVD("D1", "Algoritmos em Ação"));
biblioteca.cadastrarItem(new DVD("D2", "Banco de Dados na Prática"));
biblioteca.cadastrarItem(new Periodico("P1", "Revista Computação Brasil"));
biblioteca.cadastrarItem(new Periodico("P2", "Jornal de Tecnologia"));
biblioteca.cadastrarItem(new Equipamento("E1", "Calculadora Científica"));
biblioteca.cadastrarItem(new Equipamento("E2", "Calculadora Financeira"));

const maria = new Usuario("2024-003", "Maria");
maria.bloquear();
biblioteca.cadastrarUsuario(new Usuario("2024-001", "Ana"));
biblioteca.cadastrarUsuario(new Usuario("2024-002", "Pedro"));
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
