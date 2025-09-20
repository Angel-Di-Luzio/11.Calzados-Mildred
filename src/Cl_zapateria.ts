import Cl_vendedor from "./Cl_vendedor.js";

export default class Cl_zapateria {
    private cntVendedores:number;
    private acVentas:number;
    private mayorVenta:number;
    private venta:number;
    private vendedor:string;
    private sueldoVendedor:number;

    constructor(){
        this.cntVendedores = 0;
        this.acVentas = 0;
        this.vendedor = ""
        this.mayorVenta = 0;
        this.venta = 0;
        this.sueldoVendedor = 0;
    }

    procesarVendedor(vendedor:Cl_vendedor){
        this.acVentas += vendedor.montoVendido;
        this.cntVendedores++;
        this.vendedor = vendedor.codigo;
        this.venta = vendedor.montoVendido;
        this.sueldoVendedor = vendedor.sueldoObtenido()

        if (this.mayorVenta < this.venta){
            this.mayorVenta = this.venta;
        }
    }

    promedioDeVentas():number{
        return this.acVentas / this.cntVendedores;
    }

    get Ventas(){
        return this.acVentas;
    }

    get Vendedores(){
        return this.cntVendedores;
    }

    get Vendedor(){
        return this.vendedor;
    }

    get MayorVenta(){
        return this.mayorVenta;
    }

    get SueldoVendedor(){
        return this.sueldoVendedor;
    }
}