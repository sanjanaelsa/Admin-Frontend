export class Serviceprice {
    private id: Number;
    private staffless :string;
    private staffmore :string;
    private categoryname:string;
    private subcategoryname :string;
    private   servicename :string
    private servicecompanyname :string;
    private  servicecompanyid :string;
    private  price:string;
    constructor(id: number ,staffless:string,staffmore:string,categoryname:string,subcategoryname:string,servicename:string,servicecompanyname:string,servicecompanyid:string,price:string
    ) {
        this.id=id;
        this.staffless = staffless;
        this.staffmore = staffmore;
        this.categoryname=categoryname;
        this.subcategoryname=subcategoryname;
        this.servicename = servicename;
        this.servicecompanyname=servicecompanyname;
        this.servicecompanyid=servicecompanyid;
        this.price=price;
       

      }
}