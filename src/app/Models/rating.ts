export class Rating {
    private id: number;
    private email: string;
    private comment:string;
    private producttitle:string;
    private prodid:string;
    constructor(id:number,email:string,comment:string,producttitle:string,prodid:string) {
        this.id=id;
        this.email = email;
        this.comment=comment;
        this.producttitle=producttitle;
        this.prodid=prodid;
    

    }
}
