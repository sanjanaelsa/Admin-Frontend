import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { Subscription } from 'rxjs';

import { AlertService } from './alert.service';

@Component({
    selector: 'alert',
    template: '<p-toast></p-toast>',
    standalone: false
})
export class AlertComponent implements OnInit, OnDestroy {
    routeSubscription: any = Subscription;

    constructor(private router: Router, private alertService: AlertService) { }

    ngOnInit() {
        // clear alerts on location change
        this.routeSubscription = this.router.events.subscribe(event => {
            if (event instanceof NavigationStart) {
                this.alertService.clear();
            }
        });
    }

    ngOnDestroy() {
        // unsubscribe to avoid memory leaks
        if (this.routeSubscription) {
            this.routeSubscription.unsubscribe();
        }
    }
}