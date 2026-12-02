import { BibliotecaException } from "./BibliotecaException";

export class UsuarioNaoEncontradoException extends BibliotecaException {
    constructor(public matricula: string) {
        super(`Usuário com matrícula ${matricula} não encontrado`);
    }
}
