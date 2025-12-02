import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedService } from 'src/app/shared.service';
import { Adminusers } from 'src/app/Models/adminusers';
import { AlertService } from 'src/app/_alert';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent implements OnInit {

  userlogin = false;
  email: any = "";
  password: any = "";
  rememberMe: boolean = false;
  userobj: any = Adminusers;
  obj: any = Adminusers;

  constructor(private router: Router, private sharedService: SharedService, protected alertService: AlertService) {

  }

  ngOnInit(): void {

    if (this.sharedService.user.id) {
      this.router.navigate(['/dashboard']);
      console.log(this.sharedService.user.id);
    }
  }

  login() {
    // Trim and validate inputs
    const trimmedEmail = this.email?.trim() || '';
    const trimmedPassword = this.password?.trim() || '';
    
    if (!trimmedEmail) {
      this.alertService.error("Email Cannot Be Empty");
      return;
    }
    if (!trimmedPassword) {
      this.alertService.error("Password Cannot Be Empty");
      return;
    }
    
    // Send plain object with public fields that match backend AdminUsers entity
    const loginData = {
      id: 0,
      name: trimmedEmail,  // Backend uses 'name' field for email
      type: "",
      password: trimmedPassword,  // Ensure password is not empty
      RolesId: 0
    };
    
    // Debug: Log what we're sending (password masked)
    console.log('Sending login data:', { 
      id: loginData.id,
      name: loginData.name,
      type: loginData.type,
      password: loginData.password ? '***' : 'EMPTY',
      RolesId: loginData.RolesId
    });
      
      this.sharedService.getAdminLogin(loginData).subscribe({
        next: (data: any) => {
          this.userobj = data;
          if (this.userobj && this.userobj.token) {
            console.log(this.userobj);
            // Store user data
            localStorage.setItem("id", JSON.stringify(this.userobj.id));
            localStorage.setItem("name", JSON.stringify(this.userobj.name));
            localStorage.setItem("type", this.userobj.type);
            // Store JWT token
            localStorage.setItem("token", this.userobj.token);
            
            // Map user object for shared service
            const mappedUser = {
              id: this.userobj.id,
              name: this.userobj.name,
              email: this.userobj.email,
              type: this.userobj.type,
              rolesId: this.userobj.rolesId,
              roles: this.userobj.roles,
              token: this.userobj.token
            };
            
            this.sharedService.logIn(mappedUser);
            this.router.navigate(['/dashboard']);
          }
          else {
            this.alertService.error("Wrong Email or Password Entered");
          }
        },
        error: (error: any) => {
          console.error('Login error:', error);
          console.error('Error details:', error.error);
          
          // Handle validation errors
          if (error.error && error.error.errors) {
            const validationErrors = error.error.errors;
            const errorMessages = Object.keys(validationErrors)
              .map(key => `${key}: ${validationErrors[key].join(', ')}`)
              .join('\n');
            console.error('Validation errors:', errorMessages);
            this.alertService.error(`Validation Error: ${errorMessages}`);
          } else if (error.error && typeof error.error === 'string') {
            this.alertService.error(error.error);
          } else if (error.error && error.error.title) {
            this.alertService.error(error.error.title);
          } else {
            this.alertService.error("Wrong Email or Password Entered");
          }
        }
      });
  }

}
