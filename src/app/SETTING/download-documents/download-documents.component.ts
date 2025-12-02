import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Table, TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { SharedService } from '../../shared.service';
import { DownloadDocument } from '../../Models/download-document';
import { AlertService } from '../../_alert';

@Component({
  selector: 'app-download-documents',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, InputTextModule, ButtonModule, ConfirmDialogModule],
  templateUrl: './download-documents.component.html',
  styleUrls: ['./download-documents.component.css'],
  providers: [ConfirmationService]
})
export class DownloadDocumentsComponent implements OnInit {

  @ViewChild('docsTable') docsTable?: Table;
  documents: DownloadDocument[] = [];
  selectedFile: File | null = null;
  docTitle: string = '';
  isSubmitting = false;

  constructor(
    private service: SharedService,
    private alertService: AlertService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit() {
    this.loadDocuments();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file) {
      this.selectedFile = null;
      return;
    }

    if (file.type !== 'application/pdf') {
      this.alertService.warn('Only PDF files are allowed.');
      input.value = '';
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
  }

  upload() {
    if (!this.selectedFile || !this.docTitle.trim()) {
      this.alertService.error('Please provide a title and select a PDF file.');
      return;
    }

    this.isSubmitting = true;

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('title', this.docTitle.trim());

    this.service.uploadDocument(formData).subscribe({
      next: () => {
        this.alertService.success('Document uploaded successfully');
        this.docTitle = '';
        this.selectedFile = null;
        this.loadDocuments();
      },
      error: () => this.alertService.error('Failed to upload document'),
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

  loadDocuments() {
    this.service.getDocuments().subscribe((res: DownloadDocument[]) => {
      this.documents = res ?? [];
    });
  }

  onGlobalFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.docsTable?.filterGlobal(value, 'contains');
  }

  delete(id: number) {
    this.confirmationService.confirm({
      header: 'Delete document',
      message: 'Are you sure you want to delete this document?',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Delete',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: 'p-button-danger',
      rejectButtonStyleClass: 'p-button-text',
      accept: () => {
        this.service.deleteDocument(id).subscribe({
          next: () => {
            this.alertService.success('Document deleted successfully');
            this.loadDocuments();
          },
          error: () => this.alertService.error('Unable to delete document')
        });
      }
    });
  }

  downloadDocument(doc: DownloadDocument) {
    if (!doc?.filePath) {
      this.alertService.warn('File path not available for this document.');
      return;
    }

    const downloadName = doc.fileName || `${doc.title || 'document'}.pdf`;

    this.service.downloadDocument(doc.filePath).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = downloadName;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => this.alertService.error('Unable to download document')
    });
  }
}
