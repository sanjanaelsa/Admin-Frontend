import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard  {
  constructor(private router: Router) {}
  
  hasAccess(module: string, action: string): boolean {
    const abilitiesString = localStorage.getItem('abilities');
    const abilities = abilitiesString ? JSON.parse(abilitiesString) : null;

    if (abilities?.__all__?.includes('*')) {
      return true;
    }

    return abilities?.[module]?.includes(action) ?? false;
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

   
      // check basic authentication
      if (!localStorage.getItem('id') || !localStorage.getItem('token')) {
        this.router.navigate(['/']);
        return false;
      }

      if (localStorage.getItem('roleId') === '6' && state.url !== '/freight-calculator') {
        this.router.navigate(['/freight-calculator']);
        return false;
      }

      if (route.data['only_admin'] !==  undefined) {
        if (localStorage.getItem('roleId') !== '1') {
          this.router.navigate(['/']);
          return false;
        }
        return true;
      }

      const module = route.data['module'];
      const action = route.data['action'];
   
      if (module && action && !this.hasAccess(module, action)) {
        this.router.navigate(['/dashboard']);
        return false;
      }

      return true;
  }
  

}
