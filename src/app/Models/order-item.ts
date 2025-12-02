
export class OrderItem {
    id: number;
    articlenumber: string;
    name: string;
    pricekg: string;
    singleprice: string;
    totalprice: string;
    weight: string;
    totalweight: string;
    qty: string;
    ordersId: string;

    constructor(
        id: number,
        articlenumber: string,
        name: string,
        pricekg: string,
        singleprice: string,
        totalprice: string,
        weight: string,
        totalweight: string,
        qty: string,
        ordersId: string
    ) {
        this.id = id;
        this.articlenumber = articlenumber;
        this.name = name;
        this.pricekg = pricekg;
        this.singleprice = singleprice;
        this.totalprice = totalprice;
        this.weight = weight;
        this.totalweight = totalweight;
        this.qty = qty;
        this.ordersId = ordersId;
    }
}


