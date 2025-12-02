export class Registration {
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    companyname: string;
    companyaddress: string;
    usertype: "Individual User" | "Company User";
    constructor(id: number, firstname: string, lastname: string, email: string, companyname: string, companyaddress: string, usertype: "Individual User" | "Company User") {
        this.id = id;
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.companyname = companyname;
        this.companyaddress = companyaddress;
        this.usertype = usertype;
    }
}

export class Order {
    id: string;
    date: string | Date;
    delieveryadress: string;
    file: string;
    status: string;
    total: number;
    registerationId: number;
    registeration: Registration;
    constructor(id: string, date: string | Date, delieveryadress: string, file: string, status: string, total: number, registerationId: number, registeration: Registration) {
        this.id = id;
        this.date = date;
        this.delieveryadress = delieveryadress;
        this.file = file;
        this.status = status;
        this.total = total;
        this.registerationId = registerationId;
        this.registeration = registeration;
    }
}


