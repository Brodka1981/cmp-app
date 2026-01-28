import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
    name: 'passwordFilter',
    pure: false
})
export class PasswordFilter implements PipeTransform {
  transform(items: {key: string; value: string}[]): {
    key: string;
    value: string;
  }[] {
    if (!items) {
      return items;
    }

    return items.filter(
      (item) =>
        !item.key.toLowerCase().includes('password') && item.value !== ''
    );
  }
}
