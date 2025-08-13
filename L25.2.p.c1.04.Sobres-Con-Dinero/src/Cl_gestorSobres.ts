import Cl_sobre from './Cl_sobre';

export default class Cl_gestorSobres {
    private acDineroSobres: number = 0;
    constructor() {}
    procesarSobre(sobre: Cl_sobre) {
        this.acDineroSobres += sobre.dineroSobre(); 
    }

    totalDineroSobres(): number {
        return this.acDineroSobres;
    }
}