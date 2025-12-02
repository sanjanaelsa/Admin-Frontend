export class Carfilters {
    private year: string;
    private make: string;
    private model:string;
    private bodytype:string;
    private fueltype:string;
    private id:number;
    private makeimage:string;
    constructor(id:number,year:string,make:string,model:string,bodytype:string,fueltype:string,makeimage:string) {
        this.id=id;
        this.year = year;
        this.make=make;

        this.model=model;
        this.bodytype=bodytype;
        this.fueltype=fueltype;
        this.makeimage=makeimage;

      }
}
