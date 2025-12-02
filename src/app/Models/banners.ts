export class Banners {
    
    private value: string;
    private productid: string;
    private bnum:string;
    private Image:string;
    private banner_ID:number;
    private type:string;
    constructor(id: number ,bnum : string,image:string,value:string,productid:string,type:string) {
        this.banner_ID=id;
        this.value = value;
        this.productid=productid;
        this.bnum = bnum;
        this.Image=image;
        this.type=type;
      }
}
