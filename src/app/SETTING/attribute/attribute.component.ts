
import { Attribute, Component, OnInit } from '@angular/core';
import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router'; 
import { Attributes } from 'src/app/Models/attributes';
import { Categories } from 'src/app/Models/categories';

@Component({
    selector: 'app-attribute',
    templateUrl: './attribute.component.html',
    styleUrls: ['./attribute.component.css'],
    standalone: false
})
export class AttributeComponent implements OnInit {



  attributesList:any = [];
  attributesdata:any=[];
  name:string="";
  obj:any=Attribute;
  attributeID:string="";
  
  constructor(private sharedService: SharedService,private router: Router) { 

  }

  ngOnInit(): void {
    this.refreshAttributesList();
  }
  refreshAttributesList() {
    this.sharedService.getAttribute().subscribe(data =>{
      
       this.attributesList = data;

    });    
  }
  Edit(value:any) {
    this.sharedService.GetbyIDAttribute(value).subscribe(data=>{
     this.attributesList=data;
   
  this.name=this.attributesList.name;
  this.attributeID=this.attributesList.attributeID;

    });

  }
  saveAttributes() {
    if(this.attributeID != null )
    {    this.obj = new Attributes(this.name,Number(this.attributeID));}
    else
  {
     this.obj = new Attributes(this.name,0);

  }
    
  
    this.sharedService.postAttribute(this.obj).subscribe(data=>{
      this.refreshAttributesList();
    
    });
  }
  DeleteAttributes(value:any){
    this.sharedService.deleteAttributes(value).subscribe(data=>{
      this.refreshAttributesList();
    
    });

  }
  
}
