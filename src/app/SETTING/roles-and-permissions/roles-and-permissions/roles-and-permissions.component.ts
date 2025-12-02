import { Component, OnInit } from '@angular/core';
import { SharedService } from 'src/app/shared.service';

@Component({
    selector: 'app-roles-and-permissions',
    templateUrl: './roles-and-permissions.component.html',
    styleUrls: ['./roles-and-permissions.component.css'],
    standalone: false
})
export class RolesAndPermissionsComponent implements OnInit {

  constructor(protected sharedService: SharedService) { }

  protected rolesList: any = [];
  protected permissionsList: any = [];
  protected selectedRole: any = null;
  protected modules: string[] = []
  protected rolesAbilitiesPayload: any = [];
  protected isSaving: boolean = false;
  protected hasUnsavedChanges: boolean = false;
  protected previousRole: any = null;

  ngOnInit(): void {
    this.sharedService.getAllRoles().subscribe((data: any) => {
      this.rolesList = data;
    });
    this.sharedService.getAllAbilities().subscribe((data: any) => {
      this.permissionsList = data;
      this.modules = Object.keys(data);
    });
  }

  isAbilityChecked(abilityId: any): boolean {
    return this.selectedRole ? this.selectedRole.rolesAbilities.some((ra: any) => ra.abilitiesId === abilityId) : false;
  }

  populateRolesAbilties(): void {

    if (this.hasUnsavedChanges && this.previousRole) {
      const confirmChange = confirm('You have unsaved changes. Are you sure you want to switch roles? Your changes will be lost.');
      if (!confirmChange) {
     
        setTimeout(() => {
          this.selectedRole = this.previousRole;
        }, 0);
        return;
      }
    }

    this.previousRole = this.selectedRole;
    this.hasUnsavedChanges = false;
    
    if (this.selectedRole) {
      this.rolesAbilitiesPayload = this.selectedRole.rolesAbilities.map((ra: any) => ({
        roleId: this.selectedRole.id,
        abilitiesId: ra.abilitiesId
      }));
    } else {
      this.rolesAbilitiesPayload = [];
    }
  }

  changeRoleAbilities(abilityId: string | number, event: any): void {
    const isChecked = event.checked;
    if (isChecked) {
      this.rolesAbilitiesPayload.push({
        roleId: this.selectedRole.id,
        abilitiesId: abilityId
      });
    } else {
      this.rolesAbilitiesPayload = this.rolesAbilitiesPayload.filter((ra: any) => ra.abilitiesId !== abilityId);
    }
    
    this.hasUnsavedChanges = true;
  }

  saveRolesAbilities(): void {
    this.isSaving = true;
    console.log(this.selectedRole);
    this.sharedService.modifyRolesAbilities(this.rolesAbilitiesPayload).subscribe((data: any) => {
      this.rolesList = data;
      this.selectedRole = data.find((role: any) => role.id === this.selectedRole.id);
      this.hasUnsavedChanges = false;
      setTimeout(() => {
        this.isSaving = false;
      }, 500);
    });
  }
}
