/** Exceção base de todos os erros do domínio da biblioteca. */
export abstract class BibliotecaException extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = new.target.name;
    }
}
