"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioNaoEncontradoException = void 0;
const BibliotecaException_1 = require("./BibliotecaException");
class UsuarioNaoEncontradoException extends BibliotecaException_1.BibliotecaException {
    matricula;
    constructor(matricula) {
        super(`Usuário com matrícula ${matricula} não encontrado`);
        this.matricula = matricula;
    }
}
exports.UsuarioNaoEncontradoException = UsuarioNaoEncontradoException;
//# sourceMappingURL=UsuarioNaoEncontradoException.js.map