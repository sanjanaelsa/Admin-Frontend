import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const id = localStorage.getItem('id');
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = {};

    if (id) {
      headers['UserID'] = `${id}`;
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    if (Object.keys(headers).length) {
      request = request.clone({
        setHeaders: headers
      });
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // Check if error is 401 Unauthorized (token expired or invalid)
        if (error.status === 401) {
          // Clear all authentication data
          localStorage.removeItem('token');
          localStorage.removeItem('id');
          localStorage.removeItem('name');
          localStorage.removeItem('type');
          localStorage.removeItem('abilities');
          localStorage.removeItem('customMargin');
          localStorage.removeItem('generalMargin');
          
          // Navigate to login page
          this.router.navigate(['/']);
        }
        
        return throwError(() => error);
      })
    );
  }
}
