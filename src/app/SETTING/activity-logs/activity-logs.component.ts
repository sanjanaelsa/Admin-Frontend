import { AfterViewInit, Component, OnInit } from '@angular/core';

import { Adminusers } from 'src/app/Models/adminusers';
import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router';
import { Categories } from 'src/app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';
import { Activitylog } from 'src/app/Models/activitylog';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-activity-logs',
  templateUrl: './activity-logs.component.html',
  styleUrls: ['./activity-logs.component.css'],
  standalone: false
})
export class ActivityLogsComponent implements OnInit, AfterViewInit {


  activityLogs: Activitylog[] = []; 
  allActivityLogs: Activitylog[] = [];
  selectedLog: any = {
    id: null,
    message: '',
    actionType: '',
    loggable: '',
    loggableId: null,
    createdAt: null,
    body: ''
  };
  showActivityLogModal = false;
  p: number = 1;
  searchText: string = '';
  editorConfig: any = {
    extraAllowedContent: 'img[*]{*}(*);', // allow all image attributes
    allowedContent: true,                // disables content filtering
    toolbar: [
      []
    ]
  };
  allUsers: boolean = false;
  constructor(protected sharedService: SharedService, private router: Router, private formBuilder: FormBuilder, protected alertService: AlertService, private datePipe: DatePipe) {

  }

  ngOnInit(): void {
    this.getActivityLogs();
  }

  ngAfterViewInit(): void {

  }

  getActivityLogs(): void {
    this.sharedService.getActivityLogs().subscribe({
      next: (res) => {
        this.activityLogs = res.filter((item: any) => this.allUsers ? true : item.adminUsersId == this.sharedService.user.id);
        this.allActivityLogs = res;
      },
      error: (err) => {
        this.alertService.error('Failed to load email logs.');
        console.error(err);
      }
    });
  }

  filterActivityLogs(): void {
    this.activityLogs = this.allActivityLogs.filter((item: any) => this.allUsers ? true : item.adminUsersId == this.sharedService.user.id);
  }



  viewActivityLog(log: Activitylog): void {
    this.selectedLog = log;
    this.showActivityLogModal = true;
  }

  closeActivityLogModal(): void {
    this.showActivityLogModal = false;
    this.selectedLog = {
      id: null,
      message: '',
      actionType: '',
      loggable: '',
      loggableId: null,
      createdAt: null,
      body: ''
    };
  }



}
