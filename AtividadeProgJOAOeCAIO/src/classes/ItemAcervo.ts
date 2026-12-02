import type { Emprestavel } from "../interfaces/Emprestavel";

export abstract class ItemAcervo implements Emprestavel {
    private disponivel = true;

    constructor(
        public codigo: string,
        public titulo: string
    ) {}

    getCodigo(): string {
        return this.codigo;
    }

    getTitulo(): string {
        return this.titulo;
    }

    estaDisponivel(): boolean {
        return this.disponivel;
    }

    marcarComoEmprestado(): void {
        this.disponivel = false;
    }

    marcarComoDevolvido(): void {
        this.disponivel = true;
    }

    abstract prazoEmprestimoDias(): number;
}
