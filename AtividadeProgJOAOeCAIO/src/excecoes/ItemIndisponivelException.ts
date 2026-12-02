import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException {
    constructor(public titulo: string) {
        super(`O item "${titulo}" não está disponível para empréstimo.`);
    }
}
