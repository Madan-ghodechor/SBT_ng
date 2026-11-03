import { Pipe, PipeTransform } from '@angular/core';
import { FormatUtils } from '../utils/format.utils';

@Pipe({
  name: 'duration',
  standalone: true
})
export class DurationPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes === null || minutes === undefined || isNaN(minutes)) {
      return '';
    }
    return FormatUtils.formatMinutesToHoursMinutes(minutes);
  }
}

