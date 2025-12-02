export class Register {
    private id: number;
    private purchasevolume: string;
    private productrequired: string;
    private materialpurchased: string;
    private orderrate: string;
    private frameworksagreement: string;
    private industries: string;
    private keymanager: string;
    private country: string;
    private vatno: string;
    private firmanumber: string;
    private companyname: string;
    private companyaddress: string;
    private postalcode: string;
    private firstname: string;
    private lastname: string;
    private contact: string;
    private alterantecontactno: string;
    private email: string;
    private password: string;
    private usertype: string;
    private vatverified: boolean;
    private createdOn: Date;
    private lastUpdatedOn: Date;

    constructor(
        id: number,
        purchasevolume: string,
        productrequired: string,
        materialpurchased: string,
        orderrate: string,
        frameworksagreement: string,
        industries: string,
        keymanager: string,
        country: string,
        vatno: string,
        firmanumber: string,
        companyname: string,
        companyaddress: string,
        postalcode: string,
        firstname: string,
        lastname: string,
        contact: string,
        alterantecontactno: string,
        email: string,
        password: string,
        usertype: string,
        vatverified: boolean,
        createdOn?: Date,
        lastUpdatedOn?: Date
    ) {
        this.id = id;
        this.purchasevolume = purchasevolume;
        this.productrequired = productrequired;
        this.materialpurchased = materialpurchased;
        this.orderrate = orderrate;
        this.frameworksagreement = frameworksagreement;
        this.industries = industries;
        this.keymanager = keymanager;
        this.country = country;
        this.vatno = vatno;
        this.companyname = companyname;
        this.companyaddress = companyaddress;
        this.firmanumber = firmanumber;
        this.postalcode = postalcode;
        this.firstname = firstname;
        this.lastname = lastname;
        this.contact = contact;
        this.alterantecontactno = alterantecontactno;
        this.email = email;
        this.password = password;
        this.usertype = usertype;
        this.vatverified = vatverified;
        this.createdOn = createdOn ?? new Date();
        this.lastUpdatedOn = lastUpdatedOn ?? new Date();
    }
}
