import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";
import { Emprestimo } from "./Emprestimo";
import { UsuarioNaoEncontradoException } from "../excecoes/UsuarioNaoEncontradoException";
import { ItemNaoEncontradoException } from "../excecoes/ItemNaoEncontradoException";
import { UsuarioBloqueadoException } from "../excecoes/UsuarioBloqueadoException";
import { ItemIndisponivelException } from "../excecoes/ItemIndisponivelException";

export class Biblioteca {
    public usuarios: Usuario[] = [];
    public itens: ItemAcervo[] = [];
    public emprestimos: Emprestimo[] = [];

    cadastrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    cadastrarItem(item: ItemAcervo): void {
        this.itens.push(item);
    }

    emprestar(matricula: string, codigo: string): Emprestimo {
        let usuario: Usuario | undefined;
        for (const u of this.usuarios) {
            if (u.matricula === matricula) usuario = u;
        }
        if (!usuario) throw new UsuarioNaoEncontradoException(matricula);

        let item: ItemAcervo | undefined;
        for (const i of this.itens) {
            if (i.getCodigo() === codigo) item = i;
        }
        if (!item) throw new ItemNaoEncontradoException(codigo);

        if (usuario.bloqueado) throw new UsuarioBloqueadoException(matricula);
        if (!item.estaDisponivel()) throw new ItemIndisponivelException(item.getTitulo());

        item.marcarComoEmprestado();
        const emprestimo = new Emprestimo(usuario, item);
        this.emprestimos.push(emprestimo);
        return emprestimo;
    }

    devolver(codigo: string): void {
        for (const emprestimo of this.emprestimos) {
            if (emprestimo.ativo && emprestimo.item.getCodigo() === codigo) {
                emprestimo.item.marcarComoDevolvido();
                emprestimo.encerrar();
                return;
            }
        }
        throw new ItemNaoEncontradoException(codigo);
    }

    itensDisponiveis(): ItemAcervo[] {
        const livres: ItemAcervo[] = [];
        for (const item of this.itens) {
            if (item.estaDisponivel()) livres.push(item);
        }
        return livres;
    }
}
