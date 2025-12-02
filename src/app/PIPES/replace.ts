import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
    name: 'replacespaces',
    standalone: false
})
export class Replace implements PipeTransform {
    transform(value: string): string {
        return value.replace(/\;/g, '/');
      }
}
