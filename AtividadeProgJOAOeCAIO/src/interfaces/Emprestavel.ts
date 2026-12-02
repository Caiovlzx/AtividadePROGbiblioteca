export interface Emprestavel {
    getCodigo(): string;
    getTitulo(): string;
    estaDisponivel(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    prazoEmprestimoDias(): number;
}
