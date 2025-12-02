import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'searchByName',
    standalone: false
})
export class SearchByNamePipe implements PipeTransform {

  transform(list: any[], value: string) {

    // If there's a value passed (male or female) it will filter the list otherwise it will return the original unfiltered list. 
    return value ? list.filter(item => item.name.toLowerCase().trim().indexOf(value.toLowerCase()) !== -1) : list;

 }

}
