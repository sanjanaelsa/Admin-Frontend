import { AfterViewInit,Component, OnInit } from '@angular/core';

import { Adminusers } from 'src/app/Models/adminusers';
import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router'; 
import { Categories } from 'src/app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';
import { ActivatedRoute } from '@angular/router';


@Component({
    selector: 'app-mail-logs',
    templateUrl: './mail-logs.component.html',
    styleUrls: ['./mail-logs.component.css'],
    standalone: false
})
export class MailLogsComponent implements OnInit, AfterViewInit {

 
  emailLogs: any[] = []; // fill this via API
  selectedLog: any = {
    id: null,
    toEmail: '',
    subject: '',
    body: '',
    status: '',
    sentOn: null
  };
  showEmailModal = false;
  p: number = 1;
  searchText: string = '';
  editorConfig: any = {
    extraAllowedContent: 'img[*]{*}(*);', // allow all image attributes
    allowedContent: true,                // disables content filtering
    height: 420,
    toolbar: [[]]
  };
  isMaximized = false;

  constructor(private sharedService: SharedService,private router: Router,private formBuilder: FormBuilder,protected alertService: AlertService, protected route: ActivatedRoute) { 

  }

  ngOnInit(): void {
    this.getEmailLogs();
  }

  ngAfterViewInit(): void {

  }

  getEmailLogs(): void {
  this.sharedService.getEmailLogs().subscribe({
    next: (res) => {

      this.emailLogs = res;
      this.route.queryParams.subscribe(params => {
        if (params['id']) {
          this.emailLogs = this.emailLogs.filter(log => log.id === parseInt(params['id']));
        }
      });
    },
    error: (err) => {
      this.alertService.error('Failed to load email logs.');
      console.error(err);
    }
  });
}

  

  viewEmail(log: any): void {
    this.selectedLog = log;

    this.showEmailModal = true;
  }

  closeEmailModal(): void {
    this.showEmailModal = false;
    this.selectedLog = {
      id: null,
      toEmail: '',
      subject: '',
      body: '',
      status: '',
      sentOn: null
    };
  }

  toggleMaximize() {
    this.isMaximized = !this.isMaximized;
  }

  onMaximize() {
    this.isMaximized = true;
    this.editorConfig = {
      ...this.editorConfig,
      height: window.innerHeight - 250
    };
  }

  onUnmaximize() {
    this.isMaximized = false;
    this.editorConfig = {
      ...this.editorConfig,
      height: 420
    };
  }

}
