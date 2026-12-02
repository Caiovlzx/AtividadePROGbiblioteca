"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
class Usuario {
    matricula;
    nome;
    bloqueado = false;
    constructor(matricula, nome) {
        this.matricula = matricula;
        this.nome = nome;
    }
    bloquear() {
        this.bloqueado = true;
    }
}
exports.Usuario = Usuario;
//# sourceMappingURL=Usuario.js.map