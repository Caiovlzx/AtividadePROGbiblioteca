export class Usuario {
    public bloqueado = false;

    constructor(
        public matricula: string,
        public nome: string
    ) {}

    bloquear(): void {
        this.bloqueado = true;
    }
}
