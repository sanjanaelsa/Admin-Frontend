import { Component, OnInit, ViewChild } from '@angular/core';
import { Table } from 'primeng/table';
import { Role } from 'src/app/Models/role';
import { SharedService } from 'src/app/shared.service';
import { AlertService } from 'src/app/_alert';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css',
  standalone: false
})
export class RolesComponent implements OnInit {
  @ViewChild('rolesTable') rolesTable!: Table;

  // Properties for roles list and form data
  rolesList: any[] = [];
  name: string = '';
  usersID: string = '';
  
  // Properties for edit modal
  showEditModal: boolean = false;
  selectedRole: any = {
    id: 0,
    name: ''
  };

  constructor(
    private sharedService: SharedService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadRoles();
  }

  // Load all roles from the API
  loadRoles(): void {
    this.sharedService.getAllRoles().subscribe({
      next: (data) => {
        this.rolesList = data;
      },
      error: (error) => {
        console.error('Error loading roles:', error);
        this.alertService.error(error.error);
      }
    });
  }

  // Add a new role
  addRole(): void {
    if (!this.name.trim()) {
      this.alertService.error('Please enter a role title');
      return;
    }

    const payload = {
      name: this.name.trim()
    };

    this.sharedService.addRole(payload).subscribe({
      next: (response) => {
        this.alertService.success('Role added successfully');
        this.name = ''; // Clear the form
        this.loadRoles(); // Refresh the list
      },
      error: (error) => {
        console.error('Error adding role:', error);
        this.alertService.error(error.error);
      }
    });
  }

  // Edit role - open modal with selected role data
  Editusers(roleId: number): void {
    const role = this.rolesList.find(r => r.id === roleId);
    if (role) {
      this.selectedRole = {
        id: role.id,
        name: role.name
      };
      this.showEditModal = true;
    }
  }

  // Update role
  updateRole(): void {
    if (!this.selectedRole.name.trim()) {
      this.alertService.error('Please enter a role title');
      return;
    }

    const payload = {
      id: this.selectedRole.id,
      name: this.selectedRole.name.trim()
    };

    this.sharedService.updateRole(payload).subscribe({
      next: (response) => {
        this.alertService.success('Role updated successfully');
        this.closeEditModal();
        this.loadRoles(); // Refresh the list
      },
      error: (error) => {
        console.error('Error updating role:', error);
        this.alertService.error(error.error);
      }
    });
  }

  // Delete role
  Deleteusers(roleId: number): void {
    if (confirm('Are you sure you want to delete this role?')) {
      this.sharedService.deleteRole(roleId).subscribe({
        next: (response) => {
          this.alertService.success('Role deleted successfully');
          this.loadRoles(); // Refresh the list
        },
        error: (error) => {
          console.error('Error deleting role:', error);
          this.alertService.error(error.error);
        }
      });
    }
  }

  // Close edit modal
  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedRole = {
      id: 0,
      name: ''
    };
  }
}
