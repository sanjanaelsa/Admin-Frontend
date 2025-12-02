import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({ providedIn: 'root' })
export class AlertService {
    constructor(private messageService: MessageService) { }

    // convenience methods
    success(message: string, options?: any) {
        this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: message,
            ...options
        });
    }

    error(message: string, options?: any) {
        this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: message,
            ...options
        });
    }

    info(message: string, options?: any) {
        this.messageService.add({
            severity: 'info',
            summary: 'Info',
            detail: message,
            ...options
        });
    }

    warn(message: string, options?: any) {
        this.messageService.add({
            severity: 'warn',
            summary: 'Warning',
            detail: message,
            ...options
        });
    }

    // main alert method for backward compatibility
    alert(alert: any) {
        const severity = this.getSeverityFromType(alert.type);
        this.messageService.add({
            severity: severity,
            summary: this.getSummaryFromSeverity(severity),
            detail: alert.message,
            life: alert.autoClose ? 3000 : 0
        });
    }

    // clear all messages
    clear() {
        this.messageService.clear();
    }

    private getSeverityFromType(type: any): string {
        switch (type) {
            case 0: return 'success'; // AlertType.Success
            case 1: return 'error';   // AlertType.Error
            case 2: return 'info';    // AlertType.Info
            case 3: return 'warn';    // AlertType.Warning
            default: return 'info';
        }
    }

    private getSummaryFromSeverity(severity: string): string {
        switch (severity) {
            case 'success': return 'Success';
            case 'error': return 'Error';
            case 'info': return 'Info';
            case 'warn': return 'Warning';
            default: return 'Info';
        }
    }
}