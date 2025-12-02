export class Tyrebrandsprice {
    id:number=0;
    countrybrand:string;
    countrymade:string;
    width:string;
    height:string;
    rimsize:string;
    tyremodel:string;
    price:string;
    constructor(id:number,countrybrand: string,countrymade:string,width:string,height:string,rimsize:string,tyremodel:string,price:string) {
        this.countrybrand = countrybrand;
        this.countrymade=countrymade;
        this.width=width;
        this.height=height;
        this.rimsize=rimsize;
        this.tyremodel=tyremodel;
        this.price=price;

      }
}
