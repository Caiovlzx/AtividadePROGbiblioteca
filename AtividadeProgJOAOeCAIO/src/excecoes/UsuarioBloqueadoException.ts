import { BibliotecaException } from "./BibliotecaException";

export class UsuarioBloqueadoException extends BibliotecaException {
    constructor(public matricula: string) {
        super(`Usuário com matrícula ${matricula} está bloqueado e não pode realizar empréstimos.`);
    }
}
