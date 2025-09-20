export default class Cl_vendedor {
    constructor(codigo, sueldobase, montoVendido) {
        this._codigo = "";
        this._sueldoBase = 0;
        this._montoVendido = 0;
        this.codigo = codigo;
        this.sueldoBase = sueldobase;
        this.montoVendido = montoVendido;
    }
    set codigo(c) {
        this._codigo = c;
    }
    get codigo() {
        return this._codigo;
    }
    set sueldoBase(s) {
        this._sueldoBase = +s;
    }
    get sueldoBase() {
        return this._sueldoBase;
    }
    set montoVendido(m) {
        this._montoVendido = +m;
    }
    get montoVendido() {
        return this._montoVendido;
    }
    Comision() {
        return this.montoVendido * 0.25;
    }
    sueldoObtenido() {
        return this.sueldoBase + this.Comision();
    }
}
