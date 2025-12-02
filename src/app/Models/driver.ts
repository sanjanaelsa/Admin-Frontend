export class Driver {
    private name: string;
    private image: string;
    private opentime:string;
    private closetime:string;   
     private expiry:string;
     private email:string;
     private password:string;
     private vid:string;

    private id:number;
    constructor(id:number,name:string,image:string,opentime:string,clostime:string,expiry:string,email:string,password:string,vid:string) {
        this.id=id;
        this.name = name;
        this.image=image;
        this.opentime=clostime;
        this.expiry=expiry;
        this.email=email;
        this.password=password;
        this.vid=vid;
        this.closetime=clostime;


        

      }
}