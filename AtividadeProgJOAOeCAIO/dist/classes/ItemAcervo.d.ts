import type { Emprestavel } from "../interfaces/Emprestavel";
export declare abstract class ItemAcervo implements Emprestavel {
    codigo: string;
    titulo: string;
    private disponivel;
    constructor(codigo: string, titulo: string);
    getCodigo(): string;
    getTitulo(): string;
    estaDisponivel(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    abstract prazoEmprestimoDias(): number;
}
//# sourceMappingURL=ItemAcervo.d.ts.map