import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { DialogModule } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { AlertService } from 'src/app/_alert';
import { Order, Registration } from '../../Models/order';
import { SharedService } from '../../shared.service';
import { AuthGuard } from '../../auth.guard';
import { OrderItem } from 'src/app/Models/order-item';

@Component({
  selector: 'app-list-orders',
  templateUrl: './list-orders.component.html',
  styleUrl: './list-orders.component.css',
  standalone: false
})
export class ListOrdersComponent implements OnInit {
  ordersList: Order[] = [];
  filteredOrdersList: Order[] = [];
  selectedOrder: Order | null = null;
  selectedOrderItems: OrderItem[] = [];
  showOrderDetails: boolean = false;
  showPdfModal: boolean = false;
  pdfUrl: string | null = null;
  safePdfUrl: SafeResourceUrl | null = null;
  pdfFileName: string = '';
  showUpdateStatusModal: boolean = false;
  selectedStatus: string = 'Pending';
  statusOrderId: string = '';


  constructor(
    private sharedService: SharedService,
    protected authGuard: AuthGuard,
    private router: Router,
    private messageService: MessageService,
    private alertService: AlertService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.sharedService.fetchOrders().subscribe((orders) => {
      // Convert date strings to proper Date objects for correct parsing
      this.ordersList = orders.map(order => ({
        ...order,
        date: this.convertDateString(order.date as string)
      }));
      this.filteredOrdersList = [...this.ordersList];
    });
    // TODO: Replace with actual API call
    // this.sharedService.getOrders().subscribe({
    //   next: (orders) => {
    //     this.ordersList = orders;
    //     this.filteredOrdersList = orders;
    //   },
    //   error: (error) => {
    //     console.error('Error loading orders:', error);
    //     this.messageService.add({
    //       severity: 'error',
    //       summary: 'Error',
    //       detail: 'Failed to load orders'
    //     });
    //   }
    // });
  }


  viewOrder(orderId: string) {
    // Find the order from the list
    this.selectedOrder = this.ordersList.find(order => order.id === orderId) || null;
    
    // Get order items
    this.sharedService.getOrderDetails(orderId).subscribe((orderItems) => {
      this.selectedOrderItems = orderItems;
      this.showOrderDetails = true;
    });
  }

  closeOrderDetailsModal() {
    this.showOrderDetails = false;
    this.selectedOrder = null;
    this.selectedOrderItems = [];
  }

  

  private convertDateString(dateString: string): Date {
    // Convert "dd-MM-yyyy" format to proper Date object
    const parts = dateString.split('-');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed in Date constructor
      const year = parseInt(parts[2], 10);
      return new Date(year, month, day);
    }
    // Fallback to current date if parsing fails
    return new Date();
  }

  updateOrderStatus(orderId: string) {
  this.statusOrderId = orderId;
  this.selectedStatus = 'Pending';
  this.showUpdateStatusModal = true;
}

confirmStatusUpdate() {
  this.sharedService.updateOrderStatus(this.statusOrderId, this.selectedStatus)
    .subscribe({
      next: () => {
        this.showUpdateStatusModal = false;
        this.loadOrders(); // refresh list
        this.alertService.success("Order status updated successfully!");
      },
      error: () => {
        this.alertService.error("Failed to update order status");
      }
    });
}



  getOrderFile(path: string) {
    const encodedPath = encodeURIComponent(path);
    
    this.sharedService.getOrderFile(encodedPath).subscribe({
      next: (blob) => {
        // Create a blob URL for the PDF
        const url = window.URL.createObjectURL(blob);
        this.pdfUrl = url;
        // Sanitize the URL for safe use in iframe
        this.safePdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url + '#toolbar=1&navpanes=1&scrollbar=1&view=FitH');
        this.pdfFileName = path.split('\\').pop() || 'order-file.pdf';
        this.showPdfModal = true;
      },
      error: (error) => {
        console.error('Error loading order file:', error);
        this.alertService.error('Failed to load order file');
      }
    });
  }

  closePdfModal() {
    this.showPdfModal = false;
    if (this.pdfUrl) {
      window.URL.revokeObjectURL(this.pdfUrl);
      this.pdfUrl = null;
    }
    this.safePdfUrl = null;
    this.pdfFileName = '';
  }

  downloadPdf() {
    if (this.pdfUrl) {
      const link = document.createElement('a');
      link.href = this.pdfUrl;
      link.download = this.pdfFileName;
      
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      
      this.alertService.success('Order file downloaded successfully');
    }
  }

  openPdfInNewTab() {
    if (this.pdfUrl) {
      window.open(this.pdfUrl, '_blank');
    }
  }

  onPdfLoadError() {
    console.warn('PDF failed to load in iframe, trying fallback');
    // The object tag will automatically show as fallback
  }
}
