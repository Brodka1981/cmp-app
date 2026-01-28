import {Pipe, PipeTransform} from '@angular/core';

@Pipe({ name: 'whitespace' })
export class WhitespacePipe implements PipeTransform {
  transform(value: string | null, ...args: unknown[]): unknown {
    let firstDigit = value?.match(/\d/);
    let symbol = value?.substring(0, firstDigit?.index);
    let number = value?.slice(firstDigit?.index);
    return symbol + ' ' + number;
  }
}
