import { Pipe, PipeTransform } from '@angular/core';
import { FormatUtils } from '../utils/format.utils';

@Pipe({
  name: 'currencyFormat',
  standalone: true
})
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: number | null | undefined, currencyCode = 'INR'): string {
    if (value === null || value === undefined || isNaN(value)) {
      return '';
    }
    return FormatUtils.formatCurrency(value, currencyCode);
  }
}

