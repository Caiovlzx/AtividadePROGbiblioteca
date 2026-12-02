import type { Usuario } from "./Usuario";
import type { ItemAcervo } from "./ItemAcervo";
export declare class Emprestimo {
    usuario: Usuario;
    item: ItemAcervo;
    dataEmprestimo: Date;
    dataPrevista: Date;
    ativo: boolean;
    constructor(usuario: Usuario, item: ItemAcervo);
    encerrar(): void;
}
//# sourceMappingURL=Emprestimo.d.ts.map