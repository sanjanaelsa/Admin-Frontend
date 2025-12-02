import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { AlertComponent } from './alert.component';
import { AlertService } from './alert.service';

@NgModule({
    imports: [CommonModule, ToastModule],
    declarations: [AlertComponent],
    providers: [AlertService, MessageService],
    exports: [AlertComponent]
})
export class AlertModule { }