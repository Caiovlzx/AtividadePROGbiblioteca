"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BibliotecaException = void 0;
/** Exceção base de todos os erros do domínio da biblioteca. */
class BibliotecaException extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = new.target.name;
    }
}
exports.BibliotecaException = BibliotecaException;
//# sourceMappingURL=BibliotecaException.js.map