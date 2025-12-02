import { AfterViewInit, Component, OnInit } from '@angular/core';

import { Adminusers } from 'src/app/Models/adminusers';
import { SharedService } from 'src/app/shared.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from 'src/app/_alert';
import { error } from 'jquery';
import Swal, { SweetAlertResult } from 'sweetalert2';

interface Role {
  id: number;
  name: string;
}

@Component({
  selector: 'app-add-users',
  templateUrl: './add-users.component.html',
  styleUrls: ['./add-users.component.css'],
  standalone: false
})
export class AddUsersComponent implements OnInit, AfterViewInit {


  usersList: any = [];
  usersdata: any = [];
  roles: Role[] = [];
  users: string = "";
  usersID: number = 0;
  usersIDList: any;
  obj: any = Adminusers;
  name: any = "";
  roleId: any = "";
  type: any = "";
  password: any = "";
  usersname: string = "";
  userForm: any;
  usertype: any = localStorage.getItem('type');

  // Modal properties
  showEditModal: boolean = false;
  selectedUser: any = {
    id: null,
    email: '',
    roleId: null,
    password: ''
  };

  constructor(public sharedService: SharedService, private router: Router, private formBuilder: FormBuilder, protected alertService: AlertService, protected route: ActivatedRoute) {
    // this.userForm = this.formBuilder.group({
    //   name: ['', Validators.required],
    // });

  }

  ngOnInit(): void {
    console.log(this.usertype);
    this.refreshusersList();
  }

  ngAfterViewInit(): void {
    // PrimeNG table doesn't need manual initialization
  }

  refreshusersList() {
    this.sharedService.getAllRoles().subscribe(data => {
      this.roles = data;
      // console.log(data);
    });
    this.sharedService.getAdminUsers().subscribe(data => {
      this.usersList = data;
      this.route.queryParams.subscribe(params => {
        if (params['id']) {
          this.usersList = this.usersList.filter((item: any) => item.id == params['id']);
        }
      });
    });
    const storedUsers = sessionStorage.getItem('usersList');
    if (storedUsers) {
      this.usersList = JSON.parse(storedUsers);
      this.route.queryParams.subscribe(params => {
        if (params['id']) {
          this.usersList = this.usersList.filter((item: any) => item.id == params['id']);
        }
      });
    }

  }
  Deleteusers(value: any) {
    Swal.fire({
      title: 'Delete user',
      text: 'Are you sure you want to delete this user?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6'
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed) {
        this.sharedService.deleteAdminUsers(value).subscribe({
          next: (data: any) => {
            this.alertService.success("User deleted successfully");
            this.refreshusersList();
          },
          error: (error) => {
            this.alertService.error(error.error);
          }
        });
      }
    });
  }
  Editusers(value: any) {
    this.openEditModal(value);
  }

  openEditModal(userId: any) {
    this.sharedService.GetbyIDAdminUsers(userId).subscribe((data: any) => {
      this.selectedUser = {
        id: data.id,
        email: data.name || data.email || '',
        roleId: data.rolesId || data.roleId,
        password: ''
      };
      this.showEditModal = true;
    });
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedUser = {
      id: null,
      email: '',
      roleId: null,
      password: ''
    };
  }

  updateUser() {
    if (this.selectedUser.id) {
      // Validation
      if (!this.selectedUser.email || !this.selectedUser.email.trim()) {
        this.alertService.error("Email is required");
        return;
      }
      if (!this.selectedUser.roleId || this.selectedUser.roleId === "0" || this.selectedUser.roleId === 0) {
        this.alertService.error("Please select a valid role");
        return;
      }

      // Send plain object instead of class instance (private fields don't serialize)
      const roleIdNum = parseInt(this.selectedUser.roleId);
      if (isNaN(roleIdNum) || roleIdNum <= 0) {
        this.alertService.error("Invalid role selected");
        return;
      }
      
      const userData = {
        id: Number(this.selectedUser.id),
        name: this.selectedUser.email.trim(),
        type: "type",
        password: this.selectedUser.password || "",
        roleId: roleIdNum
      };

      this.sharedService.postAdminUsers(userData).subscribe({
        next: (data: any) => {
          this.alertService.success("User updated successfully");
          this.refreshusersList();
          this.closeEditModal();
        },
        error: (error) => {
          console.error('Update user error:', error);
          if (error.error && error.error.errors) {
            const validationErrors = error.error.errors;
            const errorMessages = Object.keys(validationErrors)
              .map(key => `${key}: ${validationErrors[key].join(', ')}`)
              .join('\n');
            this.alertService.error(`Validation Error: ${errorMessages}`);
          } else if (error.error && typeof error.error === 'string') {
            this.alertService.error(error.error);
          } else if (error.error && error.error.title) {
            this.alertService.error(error.error.title);
          } else {
            this.alertService.error("Failed to update user");
          }
        }
      });
    }
  }
  saveusers() {
    // Validation
    if (!this.name || !this.name.trim()) {
      this.alertService.error("Email is required");
      return;
    }
    if (!this.password || !this.password.trim()) {
      this.alertService.error("Password is required");
      return;
    }
    if (!this.roleId || this.roleId === "0" || this.roleId === 0) {
      this.alertService.error("Please select a valid role");
      return;
    }

    let sucessMessage = "User updated successfully";
    
    // Send plain object instead of class instance (private fields don't serialize)
    const roleIdNum = parseInt(this.roleId);
    if (isNaN(roleIdNum) || roleIdNum <= 0) {
      this.alertService.error("Invalid role selected");
      return;
    }
    
    const userData = {
      id: this.usersID > 0 ? Number(this.usersID) : 0,
      name: this.name.trim(),
      type: "type",
      password: this.password,
      roleId: roleIdNum
    };
    
    if (this.usersID > 0) { 
      console.log("update");
      sucessMessage = "User updated successfully";
    }
    else {
      console.log("add");
      sucessMessage = "User added successfully";
    }

    // Debug: Log what we're sending
    console.log('Sending user data:', { ...userData, password: '***' });
    
    this.sharedService.postAdminUsers(userData).subscribe({

    next: (data: any) => {
      this.alertService.success(sucessMessage);
      this.refreshusersList();
      this.name = "";
      this.usersID = 0;
      this.password = "";
      this.type = "";
      this.roleId = "0";
    },

    error: (error) => {
        console.error('Save user error:', error);
        console.error('Error details:', error.error);
        if (error.error && error.error.errors) {
          const validationErrors = error.error.errors;
          const errorMessages = Object.keys(validationErrors)
            .map(key => `${key}: ${validationErrors[key].join(', ')}`)
            .join('\n');
          this.alertService.error(`Validation Error: ${errorMessages}`);
        } else if (error.error && typeof error.error === 'string') {
          this.alertService.error(error.error);
        } else if (error.error && error.error.title) {
          this.alertService.error(error.error.title);
        } else {
          this.alertService.error("Failed to save user");
        }
      }
    });
  }

  onChange($event: any) {
    let text = $event.target.options[$event.target.options.selectedIndex].text;
    this.usersname = text;
  }

  getRoleName(roleId: number): string {
    const role = this.roles.find(role => role.id == roleId);
    return role ? role.name : 'Super Admin';
  }

}
