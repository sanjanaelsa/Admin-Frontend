import { Pipe, PipeTransform } from '@angular/core';

interface ModuleMapper {
  [key: string]: {
    name: string,
    url: string
  }
}

@Pipe({
    name: 'moduleMapper',
    standalone: false
})


export class ModuleMapperPipe implements PipeTransform {
  
  
  private rolesMap: ModuleMapper = {
    'AdminUsers': {
      name: 'Admin Users',
      url: 'admin-users'
    },
    'registeration': {
      name: 'Companies & Clients',
      url: 'viewproduct'
    },
    'registeration_individual': {
      name: 'Individual Users',
      url: 'users'
    },
    'EmailLog': {
      name: 'Mail Logs',
      url: 'mail-logs'
    }
  }

  transform(value: string, isUrl: boolean = false): string {
    if (isUrl) {
      return this.rolesMap[value as keyof typeof this.rolesMap]?.url || value;
    }
    return this.rolesMap[value as keyof typeof this.rolesMap]?.name || value;
  }

}