import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
    name: 'unionObject',
    pure: true
})
export class UnionObjectPipe implements PipeTransform {
  transform(value: any, args: any): any {
    return {...value, ...args};
  }
}
