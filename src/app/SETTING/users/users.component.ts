import { AfterViewInit, Component, OnInit } from '@angular/core';
import { User } from 'src/app/Models/user';
import { SharedService } from 'src/app/shared.service';
import { Router } from '@angular/router';
import { Categories } from 'src/app/Models/categories';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';
import { AuthGuard } from 'src/app/auth.guard';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-users',
    templateUrl: './users.component.html',
    styleUrls: ['./users.component.css'],
    standalone: false
})
export class UsersComponent implements OnInit, AfterViewInit {

  usersList: any = [];
  usersdata: any = [];
  data: any = [];
  users: string = "";
  usersID: string = "";
  usersIDList: any;
  obj: any = User;
  firstname: any = "";
  lastname: any = "";
  draft: any = "";
  password: any = "";
  selectedUser: any = {
    id: null,
    firstname: '',
    lastname: '',
    contact: '',
    email: ''
  };
  showEditModal: boolean = false;
  
  // Email functionality properties
  emailModalOpen = false;
  emailMaximized = false;
  emailPreviewDialogVisible = false;
  selectedTemplate: string = '';
  emailPreviewContent: string = '';
  emailTo: string = '';
  emailSubject: string = '';
  editorContent: string = '';
  emailToInput: string = '';
  emailList: string[] = [];

  // Email templates and types from shared service
  emailTemplates: { [key: string]: string } = {};
  emailTypes: string[] = [];

  // CKEditor configuration
  editorConfig: any = {
    extraAllowedContent: 'img[*]{*}(*);',
    allowedContent: true,
    toolbar: [
      ['Bold', 'Italic', 'Underline'],
      ['Cut', 'Copy', 'Paste'],
      ['Undo', 'Redo'],
      ['NumberedList', 'BulletedList'],
      ['Link', 'Unlink'],
      ['Image']
    ]
  };
  previewEditorConfig: any = {
    ...this.editorConfig,
    height: '65vh'
  };

  usersname: string = "";
  userForm: any;
  constructor(private sharedService: SharedService, private router: Router, private formBuilder: FormBuilder, protected alertService: AlertService, protected authGuard: AuthGuard, protected route: ActivatedRoute) {
    this.userForm = this.formBuilder.group({
      name: ['', Validators.required],
    });
  }

  createdUpdatedByMe: boolean = false;

  ngOnInit(): void {
    this.refreshusersList();
    this.loadEmailTemplates();
  }

  loadEmailTemplates() {
    this.emailTemplates = this.sharedService.emailTemplates;
    this.emailTypes = this.sharedService.emailTypes;
  }

  ngAfterViewInit(): void {
    // PrimeNG table doesn't need manual initialization
  }

  refreshusersList() {
    this.usersIDList = this.data;
    this.usersID = this.usersIDList.id;
    this.firstname = this.usersIDList.firstname;
    this.lastname = this.usersIDList.lastname;
    this.password = this.usersIDList.password;
    this.draft = this.usersIDList.draft;

    this.usersList = this.data

    this.sharedService.getProducts().subscribe(data => {


      this.usersList = data.filter(item => item.usertype == "Individual User");
      this.route.queryParams.subscribe(params => {
        if(params['id']){
          this.usersList = this.usersList.filter((item: any) => item.id == params['id']);
        }
      });
      if(this.createdUpdatedByMe){
        this.usersList = this.usersList.filter((item: any) => {
          return item.createdBy == this.sharedService.user.id || item.updatedBy == this.sharedService.user.id;
        });
      }
      for (let i = 0; i <= this.usersList.length; i++) {

        this.usersList[i].usersID = JSON.parse(this.usersList[i].id);
        this.usersList[i].firstname = JSON.parse(this.usersList[i].firstname);
        this.usersList[i].lastname = JSON.parse(this.usersList[i].lastname);
        this.usersList[i].contact = JSON.parse(this.usersList[i].contact);
        this.usersList[i].email = JSON.parse(this.usersList[i].email);
        this.usersList[i].ispublished = JSON.parse(this.usersList[i].ispublished);
      }

    });
  }
  Deleteusers(value: any) {
    this.sharedService.deleteCompany(value).subscribe(data => {
      if (data) {
        this.alertService.success("Successfull");
        this.refreshusersList();
      }
      else {
        this.alertService.error("Error");
      }

    });

  }

  Editusers(value: any) {
    this.sharedService.GetbyIDUsers(value).subscribe(data => {
      this.usersIDList = data;
      this.route.queryParams.subscribe(params => {
        if(params['id']){
          this.usersIDList = this.usersIDList.filter((item: any) => item.id == params['id']);
        }
      });
      this.users = this.usersIDList.name;
      this.usersID = this.usersIDList.users_ID;

    });

  }
  // saveusers() {
  //   if(this.usersID != null )
  //   {    this.obj = new users(this.users,Number(this.usersID));}
  //   else
  // {
  //    this.obj = new users(this.users,0);

  // }

  //   this.sharedService.postusers(this.obj).subscribe(data=>{

  //     if(data == true)
  //     {    
  //        this.alertService.success("Successfull");
  //     this.refreshusersList();
  //   this.users="";
  //   this.usersID="";}
  //   else
  //   {
  //     this.alertService.error("Error");
  //   }

  //   });
  // }
  onChange($event: any) {
    let text = $event.target.options[$event.target.options.selectedIndex].text;
    this.usersname = text;


  }

  openEditModal(user: any) {
    // Create a copy to avoid editing the table data directly
    this.selectedUser = { ...user };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.selectedUser = {
      id: null,
      firstname: '',
      lastname: '',
      contact: '',
      email: ''
    };
    this.showEditModal = false;
  }

  updateUser() {
    // Call your API to update the user
    this.sharedService.postREGISTER(this.selectedUser).subscribe(response => {
      // Update the usersList with new data
      const index = this.usersList.findIndex((u: any) => u.id === this.selectedUser.id);
      if (index !== -1) {
        this.usersList[index] = { ...this.selectedUser };
      }
      this.closeEditModal();
    });
  }

  PublishUsers(value: any, id: any) {
    this.sharedService.publish(value, id).subscribe(data => {
      if (data == true) {
        this.alertService.success("Successfull");
        this.refreshusersList();
      }
      else {
        this.alertService.error("Error");
      }

    });

  }

  BlockUsers(value: any, id: any) {
    this.sharedService.block(value, id).subscribe(data => {
      if (data == true) {
        this.alertService.success("Successfull");
        this.refreshusersList();
      }
      else {
        this.alertService.error("Error");
      }

    });

  }

  // Email functionality methods
  openEmailModal(user: any) {
    this.selectedUser = { dataItem: user };
    this.emailModalOpen = true;
    this.emailPreviewContent = '';
    this.emailList = [user.email]; // Pre-populate with user's email
  }

  closeEmailModal() {
    this.emailModalOpen = false;
    this.emailPreviewDialogVisible = false;
    this.selectedTemplate = '';
    this.emailPreviewContent = '';
    this.emailList = [];
    this.emailToInput = '';
    this.emailSubject = '';
    this.editorContent = '';
  }

  loadEmailTemplate(templateKey: string) {
    this.selectedTemplate = templateKey;
    const template = this.emailTemplates[templateKey] || '';
    this.editorContent = this.fillTemplate(template, this.selectedUser?.dataItem);
  }

  fillTemplate(template: string, data: any): string {
    return template.replace(/\{\{(.*?)\}\}/g, (_, key) => data?.[key.trim()] || '');
  }

  sendEmail() {
    this.syncPendingEmailInput();
    const recipients = this.emailList;

    const payload = {
      email: this.selectedTemplate,
      to: recipients,
      subject: this.emailSubject,
      value: this.editorContent,
      id: String(this.selectedUser?.dataItem.id)
    };

    if(recipients.length == 0){
      Swal.fire({
        icon: 'warning',
        title: 'No Recipients',
        text: 'Please add at least one email',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6'
      });
      return;
    }

    this.sharedService.sendEmail(payload).subscribe({
      next: data => {
        console.log("Email sent", data);
        this.alertService.success("Email sent successfully");
        this.closeEmailModal();
        this.refreshusersList();
      },
      error: err => {
        console.error("Send failed", err);
        this.alertService.error("Failed to send email");
      }
    });
  }

  addEmail(): void {
    const emails = this.emailToInput.split(';').map(e => e.trim()).filter(e => e);

    emails.forEach(email => {
      if (this.isValidEmail(email) && !this.emailList.includes(email)) {
        this.emailList.push(email);
      }
    });

    this.emailToInput = '';
  }

  removeEmail(index: number): void {
    this.emailList.splice(index, 1);
  }

  handleEmailInput(event: KeyboardEvent): void {
    const separators = [';', 'Enter'];
    const inputValue = this.emailToInput.trim();

    if (separators.includes(event.key) && inputValue) {
      const emails = inputValue.split(';').map(e => e.trim()).filter(e => !!e);

      emails.forEach(email => {
        if (this.isValidEmail(email) && !this.emailList.includes(email)) {
          this.emailList.push(email);
        }
      });

      this.emailToInput = '';
      event.preventDefault();
    }
  }

  private syncPendingEmailInput(): void {
    const pending = this.emailToInput.trim();
    if (!pending) {
      return;
    }

    const emails = pending.split(';').map(e => e.trim()).filter(e => !!e);
    emails.forEach(email => {
      if (this.isValidEmail(email) && !this.emailList.includes(email)) {
        this.emailList.push(email);
      }
    });
    this.emailToInput = '';
  }

  onEmailMaximize(event: any) {
    const maximized = !!(event && (event.maximized ?? event?.target?.maximized));
    this.emailMaximized = maximized;
    this.editorConfig = {
      ...this.editorConfig,
      height: maximized ? window.innerHeight - 300 : 300
    };
  }

  openPreviewDialog() {
    this.updatePreviewEditorConfig(false);
    this.emailPreviewDialogVisible = true;
  }

  closePreviewDialog() {
    this.emailPreviewDialogVisible = false;
  }

  onPreviewMaximize(event: any) {
    const maximized = !!(event && (event.maximized ?? event?.target?.maximized));
    this.updatePreviewEditorConfig(maximized);
  }

  private updatePreviewEditorConfig(maximized: boolean) {
    const height = maximized
      ? `${Math.max(window.innerHeight - 220, 400)}px`
      : `${Math.max(window.innerHeight - 320, 400)}px`;

    this.previewEditorConfig = {
      ...this.editorConfig,
      height
    };
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
