"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemAcervo = void 0;
class ItemAcervo {
    codigo;
    titulo;
    disponivel = true;
    constructor(codigo, titulo) {
        this.codigo = codigo;
        this.titulo = titulo;
    }
    getCodigo() {
        return this.codigo;
    }
    getTitulo() {
        return this.titulo;
    }
    estaDisponivel() {
        return this.disponivel;
    }
    marcarComoEmprestado() {
        this.disponivel = false;
    }
    marcarComoDevolvido() {
        this.disponivel = true;
    }
}
exports.ItemAcervo = ItemAcervo;
//# sourceMappingURL=ItemAcervo.js.map