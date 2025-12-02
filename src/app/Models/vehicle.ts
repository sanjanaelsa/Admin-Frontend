export class Vehicle {
    private category: string;
    private make: string;
    private model:string;
    private year:string;   
     private numberplate:string;
    private id:number;
    constructor(id:number,category:string,make:string,model:string,year:string,numberplate:string) {
        this.id=id;
        this.category = category;
        this.make=make;
        this.model=model;
        this.year=year;
        this.numberplate=numberplate;


        

      }
}