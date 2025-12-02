import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'commasplit',
    standalone: false
})
export class CommasplitPipe implements PipeTransform {
  transform(text: string, by: string) {
    let arr = text.split(by);
    console.log(arr);
    return arr
  }
}
