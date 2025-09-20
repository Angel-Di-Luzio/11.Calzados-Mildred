export default class Cl_vendedor {
    private _codigo:string = "";
    private _sueldoBase:number = 0;
    private _montoVendido:number = 0;

    constructor(codigo:string, sueldobase:number, montoVendido:number){
        this.codigo = codigo;
        this.sueldoBase = sueldobase;
        this.montoVendido = montoVendido;
    }

    set codigo(c:string){
        this._codigo = c;
    }

    get codigo():string{
        return this._codigo;
    }

    set sueldoBase(s:number){
        this._sueldoBase = +s;
    }

    get sueldoBase():number{
        return this._sueldoBase;
    }
    
    set montoVendido(m:number){
        this._montoVendido = +m;
    }

    get montoVendido():number{
        return this._montoVendido;
    }

    Comision():number{
        return this.montoVendido * 0.25;
    }

    sueldoObtenido():number {
        return this.sueldoBase + this.Comision();
    }
}