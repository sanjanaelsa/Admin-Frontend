import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
// import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic'
import { Products } from 'src/app/Models/products';
import { SharedService } from 'src/app/shared.service';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormArray, FormBuilder, FormControl, Validators } from '@angular/forms'
import { DomSanitizer } from '@angular/platform-browser';
import { ImplicitReceiver } from '@angular/compiler';
import { SafeResourceUrl } from '@angular/platform-browser';
// import { Select2Data } from 'ng-select2-component';
// import * as $ from 'jquery';
import { Router, Params } from '@angular/router';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { AlertService } from 'src/app/_alert';
import { config, map, pipe } from 'rxjs';
import { CreditreformserviceService } from '../../COMCOSERVICE/creditreformservice.service';
import { Register } from 'src/app/Models/register';
@Component({
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
    standalone: false
})
export class ProductComponent implements OnInit {
  usersList: any = [];
  usersdata: any = [];
  users: string = "";
  usersID: string = "";
  usersIDList: any;
  obj: any = Register;
  id: string = "";

  usersname: string = "";
  userForm: any;

  // Multi-step form properties
  currentStep: number = 1;
  totalSteps: number = 3;
  currentFieldset: any;
  nextFieldset: any;
  previousFieldset: any;

  q1: string = '';
  q2: string[] = [];
  q3: string[] = [];
  q4: string = '';
  q5: string = '';
  q6: string[] = [];
  q7: string = '';

  firmanumber: string = "";
  companyname: string = "";
  companyaddress: string = "";
  postalcode: string = "";
  vatnumber: string = "";
  firstname: string = "";
  lastname: string = "";
  country: string = "";
  contactno: string = "";
  alternatecontactno: string = "";
  email: string = "";
  password: string = "";
  usertype: string = "Company User"
  isChecked: boolean = false;
  vatverified: boolean = false;
  message: string = "";

  // Dropdown options
  purchaseVolumeOptions = [
    { label: 'Less than €5,000', value: '1' },
    { label: '€5,000 – €25,000', value: '2' },
    { label: '€25,000 – €100,000', value: '3' },
    { label: 'More than €100,000', value: '4' }
  ];

  orderFrequencyOptions = [
    { label: 'Less than once per quarter', value: '1' },
    { label: 'Approximately once per month', value: '2' },
    { label: 'Weekly', value: '3' },
    { label: 'Framework agreement with call-offs', value: '4' }
  ];

  frameworkAgreementOptions = [
    { label: 'Yes', value: '1' },
    { label: 'No', value: '2' },
    { label: 'Planned', value: '3' }
  ];

  keyAccountManagerOptions = [
    { label: 'Yes, please contact me.', value: '1' },
    { label: 'No, the standard ordering process is sufficient.', value: '2' }
  ];

  countryOptions = [
    { label: 'AT-Austria', value: 'AT' },
    { label: 'BE-Belgium', value: 'BE' },
    { label: 'BG-Bulgaria', value: 'BG' },
    { label: 'CY-Cyprus', value: 'CY' },
    { label: 'CZ-Czechia', value: 'CZ' },
    { label: 'DE-Germany', value: 'DE' },
    { label: 'DK-Denmark', value: 'DK' },
    { label: 'EE-Estonia', value: 'EE' },
    { label: 'EL-Greece', value: 'EL' },
    { label: 'ES-Spain', value: 'ES' },
    { label: 'FI-Finland', value: 'FI' },
    { label: 'FR-France', value: 'FR' },
    { label: 'HR-Croatia', value: 'HR' },
    { label: 'HU-Hungary', value: 'HU' },
    { label: 'IE-Ireland', value: 'IE' },
    { label: 'IT-Italy', value: 'IT' },
    { label: 'LT-Lithuania', value: 'LT' },
    { label: 'LU-Luxembourg', value: 'LU' },
    { label: 'LV-Latvia', value: 'LV' },
    { label: 'MT-Malta', value: 'MT' },
    { label: 'NL-The Netherlands', value: 'NL' },
    { label: 'PL-Poland', value: 'PL' },
    { label: 'PT-Portugal', value: 'PT' },
    { label: 'RO-Romania', value: 'RO' },
    { label: 'SE-Sweden', value: 'SE' },
    { label: 'SI-Slovenia', value: 'SI' },
    { label: 'SK-Slovakia', value: 'SK' },
    { label: 'XI-Northern Ireland', value: 'XI' }
  ];

  constructor(private sharedService: SharedService, private router: Router, private formBuilder: FormBuilder, private xmlService: CreditreformserviceService, private alertService: AlertService) {

  }

  ngOnInit(): void {
    if (!sessionStorage.getItem('reloaded')) {
      sessionStorage.setItem('reloaded', 'true');

    }
    this.refreshusersList();
    window.scrollTo(0, 0);
    
    this.initializeMultiStepForm();
  }
  refreshusersList() {
    this.sharedService.getREGISTER().subscribe(data => {


      this.usersList = data;

    });
  }
  Deleteusers(value: any) {
    this.sharedService.deleteREGISTER(value).subscribe(data => {
      if (data == true) {
        //  this.alertService.success("Successfull");
        this.refreshusersList();
      }
      else {
        // this.alertService.error("Error");
      }

    });

  }
  Editusers(value: any) {
    this.sharedService.GetbyIDREGISTER(value).subscribe(data => {
      this.usersIDList = data;

      this.users = this.usersIDList.name;
      this.usersID = this.usersIDList.users_ID;

    });

  }

  toggleArraySelection(array: string[], value: string) {
    const index = array.indexOf(value);
    if (index > -1) {
      array.splice(index, 1);
    } else {
      array.push(value);
    }
  }

  saveusers() {

    // firmanumber
    // companyname
    // companyaddress
    // postalcode
    // firstname
    // lastname
    // contactno
    // alternatecontactno
    // email
    // password
    // isChecked

    // firstname
    // lastname
    // contactno
    // alternatecontactno
    // email
    // password
    // firmanumber
    // companyname
    // companyaddress
    // postalcode
    // isChecked
    
    console.log(
      this.email,
      this.password,
      this.firstname,
      this.lastname,
      this.contactno,
      this.alternatecontactno,
      this.usertype,
      this.firmanumber,
      this.companyname,
      this.companyaddress,
      this.postalcode
    )
    // Version 1: All fields checked individually, some fields checked more than once (redundant)
    if (
      !this.email ||
      !this.password ||
      !this.firstname ||
      !this.lastname ||
      !this.contactno ||
      !this.alternatecontactno ||
      !this.usertype ||
      !this.firmanumber ||
      !this.companyname ||
      !this.companyaddress ||
      !this.postalcode
    ) {
      this.alertService.error('All fields are required step 2 ');
      return;
    }


    this.obj = new Register(0, this.q1, this.q2.join(','), this.q3.join(','), this.q4, this.q5, this.q6.join(','), this.q7, this.country, this.vatnumber, this.firmanumber, this.companyname,
      this.companyaddress, this.postalcode, this.firstname, this.lastname, this.contactno,
      this.alternatecontactno, this.email, this.password, this.usertype, this.vatverified);




    this.sharedService.postREGISTER(this.obj).subscribe({
      next: () => {
        this.refreshusersList();
        this.nextStep();
      },
      error: (error) => {
        this.alertService.error('Error saving user:', error);
      }
    })

    
  }

  verifyvat() {
    this.xmlService.getXmlData(this.vatnumber).subscribe({
      next: (xmlDoc: Document) => {
        console.log('XML Document:', xmlDoc);
        // You can now work with the XML Document, e.g., extract data
        const companyName = xmlDoc.getElementsByTagName('companyName')[0]?.textContent || '';
        const taxId = xmlDoc.getElementsByTagName('taxId')[0]?.textContent || '';
        const postcode = xmlDoc.getElementsByTagName('postcode')[0]?.textContent || '';
        const place = xmlDoc.getElementsByTagName('place')[0]?.textContent || '';
        const street = xmlDoc.getElementsByTagName('street')[0]?.textContent || '';
        const streetNumber = xmlDoc.getElementsByTagName('streetNumber')[0]?.textContent || '';
        const country = xmlDoc.getElementsByTagName('country')[0]?.textContent || '';

        const completeadress = place + "," + street + "," + streetNumber + "," + country;

        this.companyname = companyName;
        this.companyaddress = completeadress;
        this.postalcode = postcode;
        if (companyName) {
          this.message = this.vatnumber + " " + "Vat Number Found";
          this.vatverified = true;
        }
        else {
          this.message = this.vatnumber + " " + "Vat Number Not Found";
          this.vatverified = false;
        }

      },
      error: (error) => {
        console.error('Error fetching XML data:', error);
      }
    });
  }

  // Validation method to check if form can proceed to next step
  canProceedToNextStep(): boolean {
    // Add your validation conditions here
    // Example conditions - modify as needed:
    const errors: Array<{
      field: string;
      message: string;
    }> = [];
    
    // Check if required fields are filled
    if (!this.q1 || this.q1 === '') {
      errors.push({ field: 'q1', message: 'Please select an option for question 1' });
    }
    
    if (!this.q2 || this.q2.length === 0) {
      errors.push({ field: 'q2', message: 'Please select at least one material for question 2' });
    }
    
    if (!this.q3 || this.q3.length === 0) {
      errors.push({ field: 'q3', message: 'Please select at least one product type for question 3' });
    }
    
    if (!this.q4 || this.q4 === '') {
      errors.push({ field: 'q4', message: 'Please select an option for question 4' });
    }
    
    if (!this.q5 || this.q5 === '') {
      errors.push({ field: 'q5', message: 'Please select an option for question 5' });
    }
    
    if (!this.q6 || this.q6.length === 0) {
      errors.push({ field: 'q6', message: 'Please select at least one industry for question 6' });
    }
    
    if (!this.q7 || this.q7 === '') {
      errors.push({ field: 'q7', message: 'Please select an option for question 7' });
    }
    
    if (!this.country || this.country === '') {
      errors.push({ field: 'country', message: 'Please select a country' });
    }
    
    if (!this.vatnumber || this.vatnumber === '') {
      errors.push({ field: 'vatnumber', message: 'Please enter a VAT number' });
    }
    
    // Check if VAT verification was successful
    if (!this.message || !this.message.includes('Vat Number Found')) {
      errors.push({ field: 'vatnumber', message: 'Please verify your VAT number before proceeding' });
    }
    
    if (errors.length > 0) {
      let title: string = "Please complete all required fields before proceeding";
      if (errors.length > 1 && errors.some(error => error.field === 'vatnumber')) {
        title = "Please complete all required fields before proceeding and verify your VAT number";
      }
      if (errors.length === 1 && errors.some(error => error.field === 'vatnumber')) {
        title = "Please verify your VAT number before proceeding";
      }
      this.alertService.error(title);

      console.log(errors.map(error => error.message).join('\n'));
      return false;
    }

    return true;
  }

  // Multi-step form methods
  initializeMultiStepForm(): void {
    this.currentStep = 1;
    this.setProgressBar(this.currentStep);
    this.updateFieldsetVisibility();
  }

  nextStep(): void {

    if (!this.canProceedToNextStep()) {
      return;
    }

    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.setProgressBar(this.currentStep);
      this.updateFieldsetVisibility();
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.setProgressBar(this.currentStep);
      this.updateFieldsetVisibility();
    }
  }

  setProgressBar(curStep: number): void {
    const percent = ((100 / this.totalSteps) * curStep).toFixed();
    const progressBar = document.querySelector('.progress-bar') as HTMLElement;
    if (progressBar) {
      progressBar.style.width = percent + '%';
    }
  }

  updateFieldsetVisibility(): void {
    const fieldsets = document.querySelectorAll('fieldset');
    fieldsets.forEach((fieldset, index) => {
      const fieldsetElement = fieldset as HTMLElement;
      if (index + 1 === this.currentStep) {
        fieldsetElement.style.display = 'block';
        fieldsetElement.style.opacity = '1';
      } else {
        fieldsetElement.style.display = 'none';
        fieldsetElement.style.opacity = '0';
      }
    });

    // Update progress bar active states
    const progressItems = document.querySelectorAll('#progressbar li');
    progressItems.forEach((item, index) => {
      if (index < this.currentStep) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  // verifyvat(){

  //   const xmlString = `
  //       <companyInfo>
  //         <companyName>Comco Plastics Ltd</companyName>
  //         <taxId>AE123456789</taxId>
  //         <postcode>12345</postcode>
  //         <place>Dubai</place>
  //         <street>Industrial Road</street>
  //         <streetNumber>42A</streetNumber>
  //         <country>UAE</country>
  //       </companyInfo>
  //     `;

  //     const parser = new DOMParser();
  //     const xmlDoc = parser.parseFromString(xmlString, "application/xml");


  //       console.log('XML Document:', xmlDoc);
  //       // You can now work with the XML Document, e.g., extract data
  //       const companyName = xmlDoc.getElementsByTagName('companyName')[0]?.textContent || '';
  //       const taxId = xmlDoc.getElementsByTagName('taxId')[0]?.textContent || '';
  //       const postcode = xmlDoc.getElementsByTagName('postcode')[0]?.textContent || '';
  //       const place = xmlDoc.getElementsByTagName('place')[0]?.textContent || '';
  //       const street = xmlDoc.getElementsByTagName('street')[0]?.textContent || '';
  //       const streetNumber = xmlDoc.getElementsByTagName('streetNumber')[0]?.textContent || '';
  //       const country = xmlDoc.getElementsByTagName('country')[0]?.textContent || '';

  //       const completeadress= place +","+ street + "," + streetNumber + "," + country  ; 

  //       this.companyname=companyName;
  //       this.companyaddress=completeadress;
  //       this.postalcode=postcode;
  //       if(companyName)
  //       {
  //         this.message = this.vatnumber +  " "  + "Vat Number Found";
  //       }
  //       else{
  //         this.message = this.vatnumber +  " "  + "Vat Number Not Found";

  //       }




  // }


}