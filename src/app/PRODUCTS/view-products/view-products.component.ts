import { Component, OnInit } from '@angular/core';
import { SharedService } from 'src/app/shared.service';
import { AlertService } from 'src/app/_alert';
import { Router, Params, ActivatedRoute } from '@angular/router';
import * as myGlobals from 'src/app/Global/global';
import { AuthGuard } from 'src/app/auth.guard';
import Swal, { SweetAlertResult } from 'sweetalert2';


@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrls: ['./view-products.component.css'],
  standalone: false
})
export class ViewProductsComponent implements OnInit {

  ProductsList: any = [];
  allProductsList: any = [];
  imageurl: any = "";
  p: number = 1;
  searchText = '';
  usertype: any = localStorage.getItem('type');
  emailModalOpen = false;
  emailMaximized = false;
  emailPreviewDialogVisible = false;
  selectedUser: any = null;
  selectedTemplate: string = '';
  emailPreviewContent: string = '';
  attributesDialogVisible = false;
  attributesSaving = false;
  companyAttributesForm: { companyId: number; mandant: string; priceGroup: string } = { companyId: 0, mandant: '', priceGroup: '' };
  mandantOptions: string[] = [];
  priceGroupOptions: string[] = [];

  emailTo: string = '';
  emailSubject: string = '';
  editorContent: string = '';
  editorConfig: any = {
    extraAllowedContent: 'img[*]{*}(*);', // allow all image attributes
    allowedContent: true,                // disables content filtering
    height: 300,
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

  emailTypes: string[] = [
    'onboarding',
    'instructions',
    'register',
    'otp-verification',
    'reset-password',
    'company-setup',
    'order-placed',
    'order-status',
    'order-tracking',
    'order-invoice'
  ];

  createdUpdatedByMe: boolean = false;

  constructor(public sharedService: SharedService, protected alertService: AlertService, public router: Router, protected authGuard: AuthGuard, protected route: ActivatedRoute) {
    this.imageurl = myGlobals.imageurl;
  }

  ngOnInit(): void {
    this.refreshtable();
  }


  refreshtable() {
    this.sharedService.getProducts().subscribe(data => {
      console.log(data);
      this.ProductsList = data.filter(item => item.usertype !== "Individual User");
      this.allProductsList = this.ProductsList;
      this.route.queryParams.subscribe(params => {
        if (params['id']) {
          this.ProductsList = this.ProductsList.filter((item: any) => item.id == params['id']);
        }
      });
    });
  }

  filterProducts(): void {
    this.ProductsList = !this.createdUpdatedByMe ? this.allProductsList : this.allProductsList.filter((item: any) => {
      return item.createdBy == this.sharedService.user.id || item.updatedBy == this.sharedService.user.id;
    });
  }

  Edit(value: string) {
    this.sharedService.changeMessage(value);
  }
  DeleteProducts(value: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This will permanently delete the selected company.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d'
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed) {
        this.sharedService.deleteCompany(value).subscribe({
          next: () => {
            this.alertService.success('Deleted successfully');
            this.refreshtable();
          },
          error: () => {
            this.alertService.error('Unable to delete');
          }
        });
      }
    });
  }
  PublishUsers(value: any, id: any) {
    this.sharedService.publish(value, id).subscribe(data => {
      if (data == true) {
        this.alertService.success("Successfull");
        this.refreshtable();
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
        this.refreshtable();
      }
      else {
        this.alertService.error("Error");
      }

    });

  }

  openMandantDialog(company: any) {
    this.companyAttributesForm = {
      companyId: company.id,
      mandant: company.mandant || '',
      priceGroup: company.priceGroup || ''
    };
    this.attributesDialogVisible = true;
    if (!this.mandantOptions.length) {
      this.loadMandants();
    }
    if (!this.priceGroupOptions.length) {
      this.loadPriceGroups();
    }
  }

  closeMandantDialog() {
    this.attributesDialogVisible = false;
    this.companyAttributesForm = { companyId: 0, mandant: '', priceGroup: '' };
  }

  private loadMandants() {
    this.sharedService.getMandants().subscribe({
      next: (options: string[]) => {
        this.mandantOptions = (options && options.length) ? options : ['ZA', 'GER'];
      },
      error: () => {
        this.mandantOptions = ['ZA', 'GER'];
      }
    });
  }

  private loadPriceGroups() {
    this.sharedService.getPriceGroups().subscribe({
      next: (options: string[]) => {
        this.priceGroupOptions = (options && options.length) ? options : ['A00', 'B00', 'C00', 'M00', 'S01'];
      },
      error: () => {
        this.priceGroupOptions = ['A00', 'B00', 'C00', 'M00', 'S01'];
      }
    });
  }

  saveMandant() {
    if (!this.companyAttributesForm.mandant) {
      this.alertService.error('Please select a mandant.');
      return;
    }

    if (!this.companyAttributesForm.priceGroup) {
      this.alertService.error('Please select a price group.');
      return;
    }

    this.attributesSaving = true;
    this.sharedService.setCompanyAttributes(this.companyAttributesForm).subscribe({
      next: () => {
        this.alertService.success('Mandant and price group updated successfully.');
        this.closeMandantDialog();
        this.refreshtable();
      },
      error: () => {
        this.alertService.error('Failed to update mandant or price group.');
      },
      complete: () => {
        this.attributesSaving = false;
      }
    });
  }


  hasAnyEmailSent(status: { [key: string]: boolean }): boolean {
    return Object.values(status || {}).some(flag => flag);
  }


  openEmailModal(user: any) {
    this.selectedUser = { dataItem: user };
    this.emailModalOpen = true;
    this.emailPreviewContent = '';
  }

  closeEmailModal() {
    this.emailModalOpen = false;
    this.selectedTemplate = '';
    this.emailPreviewContent = '';
  }

  loadEmailTemplate(templateKey: string) {
    this.selectedTemplate = templateKey;
    const template = this.sharedService.emailTemplates[templateKey] || '';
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

    if (recipients.length == 0) {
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
      next: data => console.log("Email sent", data),
      error: err => console.error("Send failed", err)
    });

    this.closeEmailModal();
    this.refreshtable();
  }

  emailToInput: string = '';
  emailList: string[] = [];

  addEmail(): void {
    const emails = this.emailToInput.split(';').map(e => e.trim()).filter(e => e);

    emails.forEach(email => {
      if (this.isValidEmail(email) && !this.emailList.includes(email)) {
        this.emailList.push(email);
      }
    });

    // for (const email of emails) {
    //   if (email && !this.emailList.includes(email)) {
    //     this.emailList.push(email);
    //   }
    // }
    this.emailToInput = '';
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

  handleSeparator(event: KeyboardEvent): void {
    if (event.key === ';') {
      event.preventDefault(); // Prevent adding semicolon
      this.addEmail();
    }
  }

  removeEmail(index: number): void {
    this.emailList.splice(index, 1);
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

      this.emailToInput = ''; // clear input after processing
      event.preventDefault(); // prevent default Enter behavior
    }
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

}
