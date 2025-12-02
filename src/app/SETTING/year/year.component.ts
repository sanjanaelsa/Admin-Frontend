import { Component, OnInit } from '@angular/core';
import { SharedService } from '../../../app/shared.service';

import { Router } from '@angular/router'; 
import { Categories } from '../../..//app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../../app/_alert';
import { Tyrebrand } from '../../Models/tyrebrand';
import { Carfilters } from '../../Models/carfilters';

@Component({
    selector: 'app-year',
    templateUrl: './year.component.html',
    styleUrls: ['./year.component.css'],
    standalone: false
})
export class YearComponent implements OnInit {


  categoryList:any = [];
  categorydata:any=[];
  category:string="";
  categoryID:string="";
  categoryIDList:any;
  obj:any=Carfilters;
  categories:string="";
  categoryname:string="";
  userForm: any;
  slug:string="";
  id:string="";
  countrybrand:string="";
  countrymade:string="";
  width:string="";
  height:string="";
  rimsize:string="";
  tyremodel:string="";
  filtervariable:string="";

  constructor(private sharedService: SharedService,private router: Router,private formBuilder: FormBuilder,protected alertService: AlertService) { 
  
  }

  ngOnInit(): void {
    this.refreshCategoriesList();
  }
  refreshCategoriesList() {
    this.sharedService.getcarfilter().subscribe(data =>{
      
   
       this.categoryList = data;
      
    });    
  }
  DeleteCategories(value:any){
    this.sharedService.deletecarfilter(value).subscribe(data=>{
      if(data == true)
      {    
         this.alertService.success("Successfull");
      this.refreshCategoriesList();
      }
    else
    {
      this.alertService.error("Error");
    }
    
    });

  }
  EditCategories(value:any) {
    this.sharedService.GetbyIDcarfilter(value).subscribe(data=>{
     this.categoryIDList=data;
   
  this.id=this.categoryIDList.id;
  this.categoryID=this.categoryIDList.id;
  this.countrybrand=this.categoryIDList.countrybrand;
 

    });

  }
  saveCategories() {
    if(this.categoryID != null )
    {    this.obj = new Carfilters(Number(this.id),this.filtervariable,"","","","","");}
    else
  {
     this.obj = new Carfilters(0,this.filtervariable,"","","","","");

  }

    this.sharedService.postcarfilter(this.obj).subscribe(data=>{
    
      if(data == true)
      {    
         this.alertService.success("Successfull");
      this.refreshCategoriesList();
    this.filtervariable="";
    this.id="";
  
  }
    else
    {
      this.alertService.error("Error");
    }
 
    });
  }
  onChange($event: any) {
    let text = $event.target.options[$event.target.options.selectedIndex].text;
    this.categoryname=text;
 

  }
}
