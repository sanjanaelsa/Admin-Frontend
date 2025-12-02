import { Component, OnInit,ViewChild } from '@angular/core';
import { SharedService } from 'src/app/shared.service';
import { AlertService } from 'src/app/_alert';
import { Router,Params  } from '@angular/router';
// import { ModalManager } from 'ngb-modal'; // Disabled - incompatible with Angular 20
import { last } from 'rxjs';
import * as myGlobals from 'src/app/Global/global';
import { DatePipe } from '@angular/common';
import { Order } from 'src/app/Models/order';
@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    standalone: false
})
export class DashboardComponent implements OnInit {

  OrdersList: Order[] =[];
  totalOrderList: Order[] =[];
  recentCompaniesList: any =[];
  orderid:string="";
imageurl:any= myGlobals.imageurl;
  // @ViewChild('myModal') myModal:any; // Disabled - modal functionality removed
  // private modalRef:any; // Disabled - modal functionality removed

  firstaname:any;
  lastname:any;
  email:any;
  phone:any;
  country:any;
  totalprice:any;
  totalcbm:any;
  datetime:any;
  address1:any;
  address2:any;
  city:any;
  orderitemslist:any=[];
  contactList:any=[];
  personcontactList:any=[];
  ProductsList:any=[];
  usersList:any=[];

  
  datePipe: DatePipe = new DatePipe('en-US');
  constructor(public sharedService: SharedService,protected alertService: AlertService,private router :Router) { }

  ngOnInit(): void {    
    this.refreshtable();
    this.refreshcontactList();
    this.refreshProducttable();
    this.refreshusersList();
    this.refreshRecentCompaniesList();
  }
  refreshtable()
  {
    var date = new Date();
    var transformDate = this.datePipe.transform(date, 'dd-MM-yyyy');

    this.sharedService.fetchOrders().subscribe(data =>{ 
      console.log(data);
      this.totalOrderList=data;
      this.OrdersList = this.totalOrderList.filter((x:any) => x.date == String(transformDate) ) ; 
   });  

  }
  refreshcontactList() {
    this.sharedService.getREGISTER().subscribe(data =>{
      console.log(data);
       this.contactList = data;
       this.personcontactList = (data as Array<any>).filter((item: any) => item.createdBy == this.sharedService.user.id || item.updatedBy == this.sharedService.user.id);
    });     
  }

  refreshRecentCompaniesList() {
    this.sharedService.getRecentREGISTER().subscribe(data =>{
      this.recentCompaniesList = data;
    });
  }
  refreshusersList() {
    this.sharedService.getUsers().subscribe(data =>{
      
   
       this.usersList = data;
      
    });    
  }
  refreshProducttable()
  {
    this.sharedService.getProducts().subscribe(data =>{ 
      console.log(data);
      this.ProductsList = data;
     for(let i=0; i<this.ProductsList.length; i++)
     {
      // Safely parse JSON fields, skip if undefined or null
      if (this.ProductsList[i].price) {
        try {
          this.ProductsList[i].price = JSON.parse(this.ProductsList[i].price);
        } catch (e) {
          // If parsing fails, keep original value
          console.warn('Failed to parse price for item', i, e);
        }
      }
      if (this.ProductsList[i].attributevalue) {
        try {
          this.ProductsList[i].attributevalue = JSON.parse(this.ProductsList[i].attributevalue);
        } catch (e) {
          console.warn('Failed to parse attributevalue for item', i, e);
        }
      }
      if (this.ProductsList[i].variations) {
        try {
          this.ProductsList[i].variations = JSON.parse(this.ProductsList[i].variations);
        } catch (e) {
          console.warn('Failed to parse variations for item', i, e);
        }
      }
     }
   });  
  }
  ViewOrderDetails(orderid:any,firstaname:any,lastname:any,email:any,phone:any,country:any,totalprice:any,totalcbm:any,datetime:any,address1:any,address2:any,city:any)

  {     

    this.orderid=orderid;
    this.firstaname=firstaname;
    this.lastname=lastname;
    this.email=email;
    this.phone=phone;
    this.country=country;
    this.totalprice=totalprice;
    this.totalcbm=totalcbm;
    this.datetime=datetime;
    this.address1=address1;
    this.address2=address2;
    this.city=city;
    this.orderitemslist=[];
  //   this.sharedService.getOrdersItems(orderid).subscribe(data =>{ 
  //     console.log(data);
  //     this.orderitemslist=data;
  //  }); 
    // Modal functionality disabled - incompatible with Angular 20
    // this.modalRef = this.modalService.open(this.myModal, {
    // size: "lg",
    // modalClass: 'mymodal',
    // hideCloseButton: false,
    // centered: false,
    // backdrop: true,
    // animation: true,
    // keyboard: false,
    // closeOnOutsideClick: true,
    // backdropClass: "modal-backdrop"
    // })
    
    // // Alternative: You could navigate to a separate page or use console.log for debugging
    // console.log('Order details:', {
    //   orderid: this.orderid,
    //   firstaname: this.firstaname,
    //   lastname: this.lastname,
    //   email: this.email,
    //   phone: this.phone,
    //   country: this.country,
    //   totalprice: this.totalprice,
    //   totalcbm: this.totalcbm,
    //   datetime: this.datetime,
    //   address1: this.address1,
    //   address2: this.address2,
    //   city: this.city,
    //   orderitemslist: this.orderitemslist
    // });

  }
}
