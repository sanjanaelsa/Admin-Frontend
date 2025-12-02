import { Component, OnInit } from '@angular/core';
import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router'; 
import { Categories } from 'src/app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';
@Component({
    selector: 'app-catagories',
    templateUrl: './catagories.component.html',
    styleUrls: ['./catagories.component.css'],
    standalone: false
})
export class CatagoriesComponent implements OnInit {
  categoryList:any = [];
  categorydata:any=[];
  category:string="";
  categoryID:string="";
  categoryIDList:any;
  obj:any=Categories;
  categories:string="";
  categoryname:string="";
  userForm: any;
  slug:string="";

  constructor(private sharedService: SharedService,private router: Router,private formBuilder: FormBuilder,protected alertService: AlertService) { 
    this.userForm = this.formBuilder.group({
      name: ['', Validators.required],
      slug: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.refreshCategoriesList();
  }
  refreshCategoriesList() {
    this.sharedService.getCategories().subscribe(data =>{
      
   
       this.categoryList = data;
      
    });    
  }
  DeleteCategories(value:any){
    this.sharedService.deleteCategory(value).subscribe(data=>{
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
    this.sharedService.GetbyIDCategory(value).subscribe(data=>{
     this.categoryIDList=data;
   
  this.category=this.categoryIDList.name;
  this.categoryID=this.categoryIDList.categories_ID;
  this.slug=this.categoryIDList.slug;
    });

  }
  saveCategories() {
    if(this.categoryID != null )
    {    this.obj = new Categories(this.category,Number(this.categoryID),this.slug,"");}
    else
  {
     this.obj = new Categories(this.category,0,this.slug,"");

  }

    this.sharedService.postCategory(this.obj).subscribe(data=>{
    
      if(data == true)
      {    
         this.alertService.success("Successfull");
      this.refreshCategoriesList();
    this.category="";
    this.categoryID="";}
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
