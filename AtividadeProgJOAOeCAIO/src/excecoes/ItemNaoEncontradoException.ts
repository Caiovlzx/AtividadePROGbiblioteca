import { BibliotecaException } from "./BibliotecaException";

export class ItemNaoEncontradoException extends BibliotecaException {
    constructor(public codigo: string) {
        super(`Item com código ${codigo} não encontrado.`);
    }
}
