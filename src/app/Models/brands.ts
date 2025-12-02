export class Brands {

    private name: string;
    private Brand_ID: number;
    private details:string;
    private Image:string;
    constructor(name: string ,id : number,desc:string,image:string) {
  
        this.name = name;
        this.Brand_ID=id;
        this.details = desc;
        this.Image=image;
      }
}
