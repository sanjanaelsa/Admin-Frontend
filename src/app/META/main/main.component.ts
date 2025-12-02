import { Component, OnInit } from '@angular/core';

import { Metamain } from 'src/app/Models/metamain';
import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router'; 
import { Categories } from 'src/app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';

@Component({
    selector: 'app-main',
    templateUrl: './main.component.html',
    styleUrls: ['./main.component.css'],
    standalone: false
})
export class MainComponent implements OnInit {


 
  usersList:any = [];
  usersdata:any=[];
  users:string="";
  usersID:string="";
  usersIDList:any;
  obj:any=Metamain;
 metatitle:any="";
 type:any="";
 metadesc:any="";
  metakeyword:string="";
  userForm: any;
  bnum:string="";
  userType:any=localStorage.getItem('type');
  pageOptions = [
    { label: 'Home', value: 'home' },
    { label: 'About Us', value: 'about' }
  ];
  constructor(protected sharedService: SharedService,private router: Router,private formBuilder: FormBuilder,protected alertService: AlertService) { 
    // this.userForm = this.formBuilder.group({
    //   name: ['', Validators.required],
    // });
  }

  ngOnInit(): void {
    this.refreshusersList();
  }
  refreshusersList() {
    this.sharedService.getmetamain().subscribe(data =>{
      
   
       this.usersList = data;
     
    });    
  }
  Deleteusers(value:any){
    this.sharedService.deletemetamain(value).subscribe(data=>{
      if(data == true)
      {    
         this.alertService.success("Successfull");
      this.refreshusersList();
      }
    else
    {
      this.alertService.error("Error");
    }
    
    });

  }
  Editusers(value:any) {
    this.sharedService.GetbyIDmetamain(value).subscribe(data=>{
     this.usersIDList=data;
 this.usersID=this.usersIDList.id;
 this.metadesc=this.usersIDList.metadesc;
 this.metatitle=this.usersIDList.metatitle;
 this.metakeyword=this.usersIDList.metakeyword;
  // this.name=this.usersIDList.name;
  // this.password=this.usersIDList.password;

    });

  }
  saveusers() {
    if(this.usersID != null )
    {    this.obj = new Metamain(Number(this.usersID) ,this.bnum,this.metatitle,this.metadesc,this.metakeyword);}
    else
  {
     this.obj = new Metamain(0,this.bnum,this.metatitle,this.metadesc,this.metakeyword);

  }

    this.sharedService.postmetamain(this.obj).subscribe(data=>{
    
      if(data == true)
      {    
         this.alertService.success("Successfull");
      this.refreshusersList();
      this.usersID="";
      this.metadesc="";
      this.metatitle="";
      this.metakeyword="";
  }
    else
    {
      this.alertService.error("Error");
    }
 
    });
  }
  onChange($event: any) {
    let text = $event.target.options[$event.target.options.selectedIndex].text;
    // this.usersname=text;
 

  }

}
