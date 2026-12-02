"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemIndisponivelException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class ItemIndisponivelException extends BibliotecaException_1.BibliotecaException {
    titulo;
    constructor(titulo) {
        super(`O item "${titulo}" não está disponível para empréstimo.`);
        this.titulo = titulo;
    }
}
exports.ItemIndisponivelException = ItemIndisponivelException;
//# sourceMappingURL=ItemIndisponivelException.js.map