export class Adminusers {
    private name: string;
    private type: string;
    private password:string;
    private roleId:number;
    private id:number;
    constructor(id:number,name:string,type:string,roleId:number, password:string) {
        this.id=id;
        this.name = name;
        this.type=type;
        this.roleId=roleId;
        this.password=password;

      }
}
