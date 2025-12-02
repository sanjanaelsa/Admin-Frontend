
export class Metamain {
    
    private metatitle: string;
    private id: number;
    private bnum:string;
    private metadesc:string;
    private metakeyword:string;
  
    constructor(id: number ,bnum : string,metatitle:string,metadesc:string,metakeyword:string) {
        this.metatitle=metatitle;
        this.metadesc = metadesc;
        this.metakeyword=metakeyword;
        this.bnum = bnum;
        this.id=id;
    
      }
}

