"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
const Emprestimo_1 = require("./Emprestimo");
const UsuarioNaoEncontradoException_1 = require("../excecoes/UsuarioNaoEncontradoException");
const ItemNaoEncontradoException_1 = require("../excecoes/ItemNaoEncontradoException");
const UsuarioBloqueadoException_1 = require("../excecoes/UsuarioBloqueadoException");
const ItemIndisponivelException_1 = require("../excecoes/ItemIndisponivelException");
class Biblioteca {
    usuarios = [];
    itens = [];
    emprestimos = [];
    cadastrarUsuario(usuario) {
        this.usuarios.push(usuario);
    }
    cadastrarItem(item) {
        this.itens.push(item);
    }
    emprestar(matricula, codigo) {
        let usuario;
        for (const u of this.usuarios) {
            if (u.matricula === matricula)
                usuario = u;
        }
        if (!usuario)
            throw new UsuarioNaoEncontradoException_1.UsuarioNaoEncontradoException(matricula);
        let item;
        for (const i of this.itens) {
            if (i.getCodigo() === codigo)
                item = i;
        }
        if (!item)
            throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigo);
        if (usuario.bloqueado)
            throw new UsuarioBloqueadoException_1.UsuarioBloqueadoException(matricula);
        if (!item.estaDisponivel())
            throw new ItemIndisponivelException_1.ItemIndisponivelException(item.getTitulo());
        item.marcarComoEmprestado();
        const emprestimo = new Emprestimo_1.Emprestimo(usuario, item);
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }
    devolver(codigo) {
        for (const emprestimo of this.emprestimos) {
            if (emprestimo.ativo && emprestimo.item.getCodigo() === codigo) {
                emprestimo.item.marcarComoDevolvido();
                emprestimo.encerrar();
                return;
            }
        }
        throw new ItemNaoEncontradoException_1.ItemNaoEncontradoException(codigo);
    }
    itensDisponiveis() {
        const livres = [];
        for (const item of this.itens) {
            if (item.estaDisponivel())
                livres.push(item);
        }
        return livres;
    }
}
exports.Biblioteca = Biblioteca;
//# sourceMappingURL=Biblioteca.js.map