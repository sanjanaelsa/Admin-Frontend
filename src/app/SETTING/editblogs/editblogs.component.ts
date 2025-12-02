import { Component, OnInit } from '@angular/core';
// import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import { Products } from 'src/app/Models/products';
import { SharedService } from 'src/app/shared.service';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormArray, FormBuilder, FormControl } from '@angular/forms'  
import { DomSanitizer } from '@angular/platform-browser';
import { ImplicitReceiver } from '@angular/compiler';
import { SafeResourceUrl } from '@angular/platform-browser';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';
import { Router,ActivatedRoute } from '@angular/router';
import { JsonPipe } from '@angular/common';
import { AlertService } from 'src/app/_alert';
import { config,map,pipe } from 'rxjs';
import * as myGlobals from 'src/app/Global/global';
import { Blogs } from 'src/app/Models/blogs';
@Component({
    selector: 'app-editblogs',
    templateUrl: './editblogs.component.html',
    styleUrls: ['./editblogs.component.css'],
    standalone: false
})
export class EditblogsComponent implements OnInit {


  BlogsList:any = [];
  Blogsdata:any=[];

  title:string="";
  desc:string="";
  metatitle:string="";
  metadesc:string="";
  keywords:string=""
  obj:any=Blogs;
  id:string="";
  userForm: any;
  
  image:string="";
  ckeConfig: any; 
  ckeConfig1: any; 
  imageUrl:string="";
  imageUrl3:string="";
  imagelinkurl:any="";
  fileToUpload:any=File;
  res:any;
  imagearray:any=[];
  constructor(private http:HttpClient , private sharedService:SharedService,private fb:FormBuilder,private sanitizer: DomSanitizer,private router:Router,protected alertService: AlertService,private route:ActivatedRoute ) { 
    this.imagelinkurl=myGlobals.imageurl;

  }

  ngOnInit(): void {
    let id;
    let sub = this.route.params.subscribe(params => {
      id = +params['id']; // (+) converts string 'id' to a numbe
    }    );
    this.sharedService.GetbyIDBlogs(id).subscribe(data=>{
      this.BlogsList=data;
    
   this.id=this.BlogsList.blogid;
   this.title=this.BlogsList.title;
   this.desc=this.BlogsList.desc;
   this.metatitle=this.BlogsList.metatitle;
   this.metadesc=this.BlogsList.metdesc;
   this.keywords=this.BlogsList.keywords;
   this.image=this.BlogsList.image;
   this.imageUrl=this.BlogsList.image;
  //  this.imagearray.push(JSON.parse(this.imageUrl));
 //   alert(this.imageUrl);
 //   alert(this.imagelinkurl);
 // console.log(this.id);
     });

    this.ckeConfig = {    
      allowedContent: true,    
      extraPlugins: 'sourcedialog',  
      removePlugins : 'sourcearea',
      forcePasteAsPlainText: false    
    }; 
    this.ckeConfig1 = {    
      allowedContent: true,    
      extraPlugins: 'sourcedialog',  
      removePlugins : 'sourcearea',
      forcePasteAsPlainText: false    
    }; 
    this.refreshBlogsList();
  }
  refreshBlogsList() {
    this.sharedService.getBlogs().subscribe(data =>{
      
       this.BlogsList = data;

    });    
  }
  Edit(value:any) {
    this.sharedService.GetbyIDBlogs(value).subscribe(data=>{
     this.BlogsList=data;
   
  this.id=this.BlogsList.blogid;
  this.title=this.BlogsList.title;
  this.desc=this.BlogsList.desc;
  this.metatitle=this.BlogsList.metatitle;
  this.metadesc=this.BlogsList.metadesc;
  this.keywords=this.BlogsList.keywords;
 
  this.imageUrl=this.BlogsList.image;
  this.res=this.imageUrl;
  console.log(this.res);
   this.imagearray.push(JSON.parse(this.imageUrl));
//   alert(this.imageUrl);
//   alert(this.imagelinkurl);
// console.log(this.id);
    });

  }
  saveBlogs() {
 
    
    if(this.id != null )
    {    this.obj = new Blogs(Number(this.id),this.title,this.imageUrl,this.desc,this.metatitle,this.metadesc,this.keywords);}
    else
  {
     this.obj = new Blogs(0,this.title,this.res,this.desc,this.metatitle,this.metadesc,this.keywords);

  }
console.log(this.obj);

    this.sharedService.postBlogs(this.obj).subscribe(data=>{
      if(data == true)
      {
        this.alertService.success("Successfull");
        this.refreshBlogsList();
      }
      else
      {
       this.alertService.error("Error");
      }
     
    });
    // this.toastr.success('everything is broken', 'Major Error', {

   
  
  }
  DeleteBlogs(value:any){
    this.sharedService.deleteBlogs(value).subscribe(data=>{
  
 if(data == true)
 {
  this.alertService.success("Successfull");
  this.refreshBlogsList();
 }
 else
 {
  this.alertService.error("Error");
 }
    
    });

  }
 

handleFileInput(file : FileList)
{
 this.fileToUpload =file.item(0);

//show image preview here
const fileName = this.fileToUpload.name;
const fileExt = fileName.substring(fileName.indexOf('.') + 0);
const filenamewithouext=fileName.substr(0, fileName.lastIndexOf(".")) + new Date().getTime() + "i" + Math.random().toString(36).substr(2, length) ;
const finalname= filenamewithouext  + fileExt;
var reader =new FileReader();
reader.onload =(event:any) => {
  this.imageUrl=event.target.result;
  this.imageUrl3=event.target.result;
}
reader.readAsDataURL(this.fileToUpload);
const formData = new FormData();
formData.append('file', this.fileToUpload, finalname);
this.sharedService.PostImageBlogs(formData).subscribe(res => {
  console.log(res);
   this.res = res;
 this.imageUrl=this.res;
  // alert(this.res);

});

}
}
