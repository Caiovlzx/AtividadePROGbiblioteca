"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emprestimo = void 0;
class Emprestimo {
    usuario;
    item;
    dataEmprestimo = new Date();
    dataPrevista;
    ativo = true;
    constructor(usuario, item) {
        this.usuario = usuario;
        this.item = item;
        this.dataPrevista = new Date();
        this.dataPrevista.setDate(this.dataPrevista.getDate() + item.prazoEmprestimoDias());
    }
    encerrar() {
        this.ativo = false;
    }
}
exports.Emprestimo = Emprestimo;
//# sourceMappingURL=Emprestimo.js.map