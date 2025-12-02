export class Services {   
    
  
    private type: string;
    private title: string;
    private location:string;
    private emirates:string;
    private id:number;
    private opentime:string;
    private closetime:string;
    private img:string;
    private expiry:string;
    private admin:string;
    private username:string;
    private password:string;
    private catid:string;
    private subid:string;
    private catname:string;
    private subname:string;
    private phone:string;
    

    constructor(id: number ,title:string,type : string,location:string,emirates:string,opentime:string,closetime:string,img:string,expiry:string,adminid:string,catid:string,subid:string,catname:string,subname:string,username:string,password:string,phone:string
    ) {
        this.id=id;
        this.title = title;
        this.type = type;
        this.location=location;
        this.emirates=emirates;
        this.opentime = opentime;
        this.closetime=closetime;
        this.img=img;
        this.expiry=expiry;
        this.admin=adminid;
        this.username=username;
        this.password=password;
        this.catid=catid;
        this.catname=catname;
        this.subname=subname;
        this.subid=subid;
        this.phone=phone;

      }
}

