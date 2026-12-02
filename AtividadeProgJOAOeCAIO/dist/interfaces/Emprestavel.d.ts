/** Contrato de qualquer item que possa ser emprestado. */
export interface Emprestavel {
    getCodigo(): string;
    getTitulo(): string;
    estaDisponivel(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    prazoEmprestimoDias(): number;
}
//# sourceMappingURL=Emprestavel.d.ts.map