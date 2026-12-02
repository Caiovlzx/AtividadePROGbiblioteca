import type { Usuario } from "./Usuario";
import type { ItemAcervo } from "./ItemAcervo";

export class Emprestimo {
    public dataEmprestimo: Date = new Date();
    public dataPrevista: Date;
    public ativo = true;

    constructor(
        public usuario: Usuario,
        public item: ItemAcervo
    ) {
        this.dataPrevista = new Date();
        this.dataPrevista.setDate(this.dataPrevista.getDate() + item.prazoEmprestimoDias());
    }

    encerrar(): void {
        this.ativo = false;
    }
}
