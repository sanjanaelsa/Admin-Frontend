import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { SharedService } from 'src/app/shared.service';
import { AuthGuard } from 'src/app/auth.guard';
import { MenuItem, PrimeIcons } from 'primeng/api';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  standalone: false
})
export class SidebarComponent implements OnInit {
  usertype: any = localStorage.getItem('type');
  items: MenuItem[] = [];
  currentUrl: string = '';
  activeClass: string = "bg-blue-200/30 rounded-md"
  
  constructor(protected router: Router, protected sharedService: SharedService, protected authGuard: AuthGuard, protected route: ActivatedRoute) { }

  ngOnInit(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentUrl = event.url;
        this.updateMenuItems();
      });

    this.currentUrl = this.router.url;
    this.updateMenuItems();
  }

  updateMenuItems(): void {
    this.items = [
      {
        label: 'Dashboard',
        icon: 'pi pi-home',
        routerLink: ['/dashboard'],
        styleClass: this.currentUrl.includes('/dashboard') ? this.activeClass : '',
      },
      ...(this.authGuard.hasAccess('Orders', 'Update') || this.authGuard.hasAccess('Orders', 'View') ? [{
        label: 'Orders',
        icon: PrimeIcons.SHOP,
        routerLink: ['/orders'],
        styleClass: this.currentUrl.includes('/orders') ? this.activeClass : '',
      }] : []),
      ...(this.authGuard.hasAccess('registeration', 'Create') || this.authGuard.hasAccess('registeration', 'View') || this.authGuard.hasAccess('registeration', 'Update') || this.authGuard.hasAccess('registeration', 'Delete') || this.authGuard.hasAccess('registeration', 'Email') ? [{
        label: 'Registeration',
        icon: PrimeIcons.ADDRESS_BOOK,
        expanded: this.currentUrl.includes('/products') || this.currentUrl.includes('/viewproduct') || this.currentUrl.includes('/users') || this.currentUrl.includes('/edit-product'),
        items: [
          ...(this.authGuard.hasAccess('registeration', 'Create') ? [{
            label: 'Add Registery',
            icon: PrimeIcons.PLUS,
            routerLink: ['/products'],
            styleClass: this.currentUrl.includes('/products') ? this.activeClass : '',
          }] : []),
          ...(this.authGuard.hasAccess('registeration', 'View') ? [{
            label: 'View Companies',
            icon: PrimeIcons.BUILDING,
            routerLink: ['/viewproduct'],
            styleClass: (this.currentUrl.includes('/viewproduct') || this.currentUrl.includes('/edit-product')) ? this.activeClass : '',
          }] : []),
          ...(this.authGuard.hasAccess('registeration', 'View') ? [{
            label: 'View Users',
            icon: PrimeIcons.ID_CARD,
            routerLink: ['/users'],
            styleClass: this.currentUrl.includes('/users') ? this.activeClass : '',
          }] : []),
        ]
      }] : []),
      {
        label: 'Settings',
        icon: PrimeIcons.COG,
        expanded: this.currentUrl.includes('/admin-users') || this.currentUrl.includes('/permissions') || this.currentUrl.includes('/roles') || this.currentUrl.includes('/metapages') || this.currentUrl.includes('/rating') || this.currentUrl.includes('/mail-logs') || this.currentUrl.includes('/activity-logs') || this.currentUrl.includes('/freight-calculator') || this.currentUrl.includes('/download-documents'),
        items: [
          ...(this.authGuard.hasAccess('AdminUsers', 'View') ? [     {
            label: 'Admin Users',
            icon: PrimeIcons.USERS,
            routerLink: ['/admin-users'],
            styleClass: this.currentUrl.includes('/admin-users') ? this.activeClass : '',
            hidden: this.sharedService.user.roleId !== 1,
          }] : []),
          ...(this.sharedService.user.roleId === 1 ? [{
            label: 'Roles',
            icon: PrimeIcons.OBJECTS_COLUMN,
            routerLink: ['/roles'],
            styleClass: this.currentUrl.includes('/roles') ? this
            .activeClass : '',
          }] : []),
          ...(this.sharedService.user.roleId === 1 ? [{
            label: 'Permissions',
            icon: PrimeIcons.SHIELD,
            routerLink: ['/permissions'],
            styleClass: this.currentUrl.includes('/permissions') ? this.activeClass : '',
          }] : []),
          {
            label: 'Meta Page',
            icon: PrimeIcons.BOOK,
            routerLink: ['/metapages'],
            styleClass: this.currentUrl.includes('/metapages') ? this.activeClass : '',
          },
          {
            label: 'Upload PDF',
            icon: PrimeIcons.DOWNLOAD,
            routerLink: ['/download-documents'],
            styleClass: this.currentUrl.includes('/download-documents') ? this.activeClass : '',
          },
          {
            label: 'Mail Logs',
            icon: PrimeIcons.ENVELOPE,
            routerLink: ['/mail-logs'],
            styleClass: this.currentUrl.includes('/mail-logs') ? this.activeClass : '',
          },
          {
            label: 'Activity Logs',
            icon: PrimeIcons.CLOCK,
            routerLink: ['/activity-logs'],
            styleClass: this.currentUrl.includes('/activity-logs') ? this.activeClass : '',
          },
          {
            label: 'Freight Calculator',
            icon: PrimeIcons.CALCULATOR,
            routerLink: ['/freight-calculator'],
            styleClass: this.currentUrl.includes('/freight-calculator') ? this.activeClass : '',
          }
        ]
      }
    ];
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
      localStorage.removeItem('token');
      this.router.navigate(['/']);
      console.log(data);
    });
  }
}
