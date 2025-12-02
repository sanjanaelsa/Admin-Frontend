import { Component, OnInit } from '@angular/core';


import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router'; 
import { Categories } from 'src/app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';
import { Contacts } from '../../Models/contacts';
@Component({
    selector: 'app-queries',
    templateUrl: './queries.component.html',
    styleUrls: ['./queries.component.css'],
    standalone: false
})
export class QueriesComponent implements OnInit {

    
  contactList:any = [];
  contactdata:any=[];
  contact:string="";
  contactID:string="";
  contactIDList:any;
  obj:any=Contacts;

  contactname:string="";
  contactForm: any;

  firstname:string="";
  lastname:string="";
  phone:string="";
  email:string="";
  subject:string="";
  desc:string="";

  constructor(private sharedService: SharedService,private router: Router,private formBuilder: FormBuilder) { 

  }

  ngOnInit(): void {
    this.refreshcontactList();
  }
  refreshcontactList() {
    this.sharedService.getContacts().subscribe(data =>{
      
   
       this.contactList = data;
      
    });     
  }
  Deletecontact(value:any){
    this.sharedService.deleteContacts(value).subscribe(data=>{
      if(data == true)
      {    
        //  this.alertService.success("Successfull");
      this.refreshcontactList();
      }
    else
    {
      // this.alertService.error("Error");
    }
    
    });

  }
  Editcontact(value:any) {
    this.sharedService.GetbyIDContacts(value).subscribe(data=>{
     this.contactIDList=data;
   
  this.contact=this.contactIDList.name;
  this.contactID=this.contactIDList.contact_ID;

    });

  }
  savecontact() {
    if(this.contactID != null )
    {    this.obj = new Contacts(Number(this.contactID),this.firstname,this.lastname,this.phone,this.email,this.subject,this.desc);}
    else
  {
     this.obj = new Contacts(0,this.firstname,this.lastname,this.phone,this.email,this.subject,this.desc);

  }

    this.sharedService.postContacts(this.obj).subscribe(data=>{
    
      if(data == true)
      {    
        //  this.alertService.success("Successfull");
      this.refreshcontactList();
    this.contact="";
    this.contactID="";}
    else
    {
      // this.alertService.error("Error");
    }
 
    });
  }
  onChange($event: any) {
    let text = $event.target.options[$event.target.options.selectedIndex].text;
    this.contactname=text;
 

  }

}
