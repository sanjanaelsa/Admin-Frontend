export class Dod {
        
    private value: string;
    private productid: string;
    private bnum:string;
    private Image:string;
    private banner_ID:number;
    private type:string;
    private details:string;
    private dealcounter:string;
    private price:string;

    constructor(id: number ,bnum : string,image:string,value:string,productid:string,type:string,details:string,dealcounter:string,price:string) {
        this.banner_ID=id;
        this.value = value;
        this.productid=productid;
        this.bnum = bnum;
        this.Image=image;
        this.type=type;
        this.details=details;
        this.dealcounter=dealcounter;
        this.price=price;

      }
}
