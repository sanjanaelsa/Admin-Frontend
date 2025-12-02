import { Component, OnInit,ViewChild } from '@angular/core';
// import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import { Products } from 'src/app/Models/products';
import { SharedService } from 'src/app/shared.service';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormArray, FormBuilder, FormControl,Validators } from '@angular/forms'  
import { DomSanitizer } from '@angular/platform-browser';
import { ImplicitReceiver } from '@angular/compiler';
import { SafeResourceUrl } from '@angular/platform-browser';
// import { Select2Data } from 'ng-select2-component';
// import * as $ from 'jquery';
import { Router,Params  } from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { AlertService } from 'src/app/_alert';
import { config,map,pipe } from 'rxjs';
import { CreditreformserviceService } from '../../COMCOSERVICE/creditreformservice.service';
import { Register } from 'src/app/Models/register';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector: 'app-view-single-product',
    templateUrl: './view-single-product.component.html',
    styleUrls: ['./view-single-product.component.css'],
    standalone: false
})
export class ViewSingleProductComponent implements OnInit {

usersList:any = [];
  usersdata:any=[];
  users:string="";
  usersID:string="";
  usersIDList:any;
  obj:any=Register;
  id: number = 0;

  usersname:string="";
  userForm: any;

  q1: string = '';
  q2: string[] = [];
  q3: string[] = [];
  q4: string = '';
  q5: string = '';
  q6: string[] = [];
  q7: string = '';

firmanumber:string="";
companyname:string="";
companyaddress:string="";
postalcode:string="";
vatnumber:string="";
firstname:string="";
lastname:string="";
country: string = "";
contactno:string="";
alternatecontactno:string="";
email:string="";
password:string="";
usertype:string="Company User"
isChecked:boolean=false;

message:string="";
constructor(private http:HttpClient , private sharedService:SharedService,private formBuilder: FormBuilder,private sanitizer: DomSanitizer,private router:Router,private alertService: AlertService,private route:ActivatedRoute  ) {
  
}

ngOnInit(): void {
     this.id = Number(this.route.snapshot.paramMap.get('id'));
     this.loadUserData(this.id);
  }

  loadUserData(id: number): void {
    this.sharedService.GetbyIDUsers(id).subscribe((data: any) => {
      this.q1 = data.purchasevolume;
      this.q2 = data.productrequired?.split(',') || [];
      this.q3 = data.materialpurchased?.split(',') || [];
      this.q4 = data.orderrate;
      this.q5 = data.frameworksagreement;
      this.q6 = data.industries?.split(',') || [];
      this.q7 = data.keymanager;
      this.vatnumber = data.vatno;
      this.country = data.country;

      this.firmanumber = data.firmanumber;
      this.companyname = data.companyname;
      this.companyaddress = data.companyaddress;
      this.postalcode = data.postalcode;
      this.firstname = data.firstname;
      this.lastname = data.lastname;
      this.contactno = data.contact;
      this.alternatecontactno = data.alterantecontactno;
      this.email = data.email;
      this.password = data.password;
      this.usertype = data.usertype;
      this.isChecked = this.usertype === 'Individual User';
    });
  }

  toggleArraySelection(array: string[], value: string): void {
    const index = array.indexOf(value);
    if (index === -1) {
      array.push(value);
    } else {
      array.splice(index, 1);
    }
  }

  verifyvat(): void {
    if (this.vatnumber.startsWith('DE')) {
      this.message = 'Valid German VAT';
    } else {
      this.message = 'Invalid VAT Format';
    }
  }

  updateUser(): void {
    const payload = {
      id: this.id,
      purchasevolume: this.q1,
      materialpurchased: this.q3.join(','),
      productrequired: this.q2.join(','),
      orderrate: this.q4,
      frameworksagreement: this.q5,
      industries: this.q6.join(','),
      keymanager: this.q7,
      vatno: this.vatnumber,
      country: this.country,
      firmanumber: this.firmanumber,
      companyname: this.companyname,
      companyaddress: this.companyaddress,
      postalcode: this.postalcode,
      firstname: this.firstname,
      lastname: this.lastname,
      contact: this.contactno,
      alterantecontactno: this.alternatecontactno,
      email: this.email,
      password: this.password,
      usertype: this.usertype
    };

    this.sharedService.postREGISTER(payload).subscribe({
      next: () => {
        alert('User updated successfully');
        this.router.navigate(['/viewproduct']); // or your desired route
      },
      error: (err) => {
        console.error('Update failed', err);
      }
    });
  }

}