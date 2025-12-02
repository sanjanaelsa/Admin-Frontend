import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from 'src/app/shared.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    standalone: false
})
export class HeaderComponent implements OnInit, OnDestroy {
  now = new Date();
  private clockInterval: any;

  constructor(protected router :Router, protected sharedService: SharedService) { }

  ngOnInit(): void {
    this.clockInterval = setInterval(() => {
      this.now = new Date();
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.clockInterval) {
      clearInterval(this.clockInterval);
    }
  }

  clearlog() {
    this.sharedService.logOut().subscribe(data => {
      this.sharedService.user = {
        id: null,
        name: null,
        type: null,
        abilities: null,
        roleId: null,
        customMargin: null,
        generalMargin: null
      };
      localStorage.removeItem('id');
      localStorage.removeItem('name');
      localStorage.removeItem('type');
      localStorage.removeItem('abilities');
      localStorage.removeItem('customMargin');
      localStorage.removeItem('generalMargin');
      this.router.navigate(['/']);
      console.log(data);
    });
  }
}
