export class Categories {
    private name: string;
    private slug: string;
    private image: string;
    private id: number;
    constructor(Category: string,Categories_ID:number,slugs:string,image:string) {
        this.name = Category;
        this.id=Categories_ID
        this.slug=slugs;
       this.image=image;

      }
}
