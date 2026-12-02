"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemNaoEncontradoException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class ItemNaoEncontradoException extends BibliotecaException_1.BibliotecaException {
    codigo;
    constructor(codigo) {
        super(`Item com código ${codigo} não encontrado.`);
        this.codigo = codigo;
    }
}
exports.ItemNaoEncontradoException = ItemNaoEncontradoException;
//# sourceMappingURL=ItemNaoEncontradoException.js.map