export class User {
    private firstname: string;
    private lastname: string;
    private id:number;
    private phone:string;
    private email:string;
    private password:string;
    constructor(id:number,firstname:string,lastname:string,phone:string,email:string,password:string) {
        this.id=id;
        this.firstname = firstname;
        this.lastname=lastname;
        this.phone=phone;
        this.email=email;
        this.password=password;

      }
}
