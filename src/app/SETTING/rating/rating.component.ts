import { Component, OnInit } from '@angular/core';


import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router'; 

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';

@Component({
    selector: 'app-rating',
    templateUrl: './rating.component.html',
    styleUrls: ['./rating.component.css'],
    standalone: false
})
export class RatingComponent implements OnInit {
  ratingList:any = [];
  constructor(private sharedService: SharedService,private router: Router,private formBuilder: FormBuilder) { 

  }

  ngOnInit(): void {
    this.refreshcontactList();
  }
  refreshcontactList() {
    this.sharedService.getRating().subscribe(data =>{
      
   
       this.ratingList = data;
      
    });     
  }
}
