
import { Categories } from "./categories";

export class Servicesub {
    private name: string;
   private categoryname:string;
   private price:string;
   private price1:string;
   private price2:string;
   private adminid:string;
   private image:string;
    private id: number;
    private category_id: number;
    private categories=new Categories("",0,"","");

    constructor(name: string,id:number,category_id:number,categoryname:string,price:string,price1:string,price2:string,image:string,adminid:string) {
        this.name = name;
        this.category_id=category_id
        this.id=id;
        this.categoryname=categoryname;
        this.price=price;
        this.price1=price1;
        this.price2=price2;
        this.image=image;
        this.adminid=adminid;

      }
}
