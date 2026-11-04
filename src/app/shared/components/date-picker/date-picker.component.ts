import {
  Component,
  ElementRef,
  EventEmitter,
  HostBinding,
  Input,
  OnInit,
  Output,
  computed,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';

export interface CalendarDay {
  date: Date;
  dateString: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isDisabled: boolean;
  isSelected: boolean;
  isInRange: boolean;
  isRangeStart: boolean;
  isRangeEnd: boolean;
}

export interface CalendarMonth {
  year: number;
  month: number;
  title: string;
  days: (CalendarDay | null)[];
}

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [CommonModule, ClickOutsideDirective],
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss'
})
export class DatePickerComponent implements OnInit {
  @Input() label: string = 'Departure';
  @Input() displayFormat: 'standard' | 'iso' | 'dmy' = 'standard';

  // Signals backing all inputs to guarantee 100% computed reactivity
  readonly selectedDateSig = signal<string>('');
  @Input()
  set selectedDate(val: string) {
    this.selectedDateSig.set(val || '');
    this.syncCalendarView();
  }
  get selectedDate(): string {
    return this.selectedDateSig();
  }

  readonly minDateSig = signal<string>('');
  @Input()
  set minDate(val: string) {
    this.minDateSig.set(val || '');
    this.syncCalendarView();
  }
  get minDate(): string {
    return this.minDateSig();
  }

  readonly maxDateSig = signal<string>('');
  @Input()
  set maxDate(val: string) {
    this.maxDateSig.set(val || '');
  }
  get maxDate(): string {
    return this.maxDateSig();
  }

  readonly rangeStartDateSig = signal<string>('');
  @Input()
  set rangeStartDate(val: string) {
    this.rangeStartDateSig.set(val || '');
  }
  get rangeStartDate(): string {
    return this.rangeStartDateSig();
  }

  readonly rangeEndDateSig = signal<string>('');
  @Input()
  set rangeEndDate(val: string) {
    this.rangeEndDateSig.set(val || '');
  }
  get rangeEndDate(): string {
    return this.rangeEndDateSig();
  }

  @Input() isReturn: boolean = false;

  readonly isOneWaySig = signal<boolean>(false);
  @Input()
  set isOneWay(val: boolean) {
    this.isOneWaySig.set(val);
  }
  get isOneWay(): boolean {
    return this.isOneWaySig();
  }

  @Input() showRemoveBtn: boolean = false;
  @Input() subtext: string = '';

  readonly emptyPromptSig = signal<string>('');
  @Input()
  set emptyPrompt(val: string) {
    this.emptyPromptSig.set(val || '');
  }
  get emptyPrompt(): string {
    return this.emptyPromptSig();
  }

  readonly emptySubtextSig = signal<string>('');
  @Input()
  set emptySubtext(val: string) {
    this.emptySubtextSig.set(val || '');
  }
  get emptySubtext(): string {
    return this.emptySubtextSig();
  }

  readonly displayEmptyPrompt = computed(() => {
    if (this.emptyPromptSig()) {
      return this.emptyPromptSig();
    }
    if (this.isReturn) {
      return this.isOneWaySig() ? 'Tap to add a return date' : 'Select Return Date';
    }
    return 'Select Date';
  });

  readonly displayEmptySubtext = computed(() => {
    if (this.emptySubtextSig()) {
      return this.emptySubtextSig();
    }
    if (this.isReturn) {
      return this.isOneWaySig() ? 'for bigger discounts' : 'Save more on round trips';
    }
    return 'Click to choose date';
  });

  readonly isOpenSig = signal<boolean>(false);
  @Input()
  set isOpen(val: boolean) {
    this.isOpenSig.set(val);
    if (val) {
      this.syncCalendarView();
      this.canCloseOutside = false;
      setTimeout(() => {
        this.canCloseOutside = true;
      }, 150);
    }
  }
  get isOpen(): boolean {
    return this.isOpenSig();
  }

  @Input() alignRight: boolean = false;

  @Output() dateChange = new EventEmitter<string>();
  @Output() opened = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();
  @Output() remove = new EventEmitter<Event>();
  @Output() addReturnClicked = new EventEmitter<void>();

  @HostBinding('class.is-open') get isOpenHostClass() {
    return this.isOpenSig();
  }

  readonly weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // Current calendar view (year and month for the primary left month)
  readonly viewYear = signal<number>(new Date().getFullYear());
  readonly viewMonth = signal<number>(new Date().getMonth());

  private canCloseOutside = false;

  // Timezone-safe parsed selected Date
  readonly parsedSelected = computed(() => {
    const s = this.selectedDateSig();
    return this.parseDate(s);
  });

  // Formatted date display signals for the trigger tile (MMT Proportions)
  readonly dayNumber = computed(() => {
    const d = this.parsedSelected();
    return d ? d.getDate().toString() : '';
  });

  readonly monthName = computed(() => {
    const d = this.parsedSelected();
    return d ? d.toLocaleString('en-US', { month: 'short' }) : '';
  });

  readonly yearShort = computed(() => {
    const d = this.parsedSelected();
    return d ? `'${d.getFullYear().toString().slice(-2)}` : '';
  });

  // Formatted as "DD MM YYYY" (e.g. "04 Nov 2026")
  readonly formattedDDMMYYYY = computed(() => {
    const d = this.parsedSelected();
    if (!d) return '';
    const day = String(d.getDate()).padStart(2, '0');
    const month = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear();
    return `${day} ${month} ${year}`;
  });

  readonly monthYear = computed(() => {
    const m = this.monthName();
    const y = this.yearShort();
    return m && y ? `${m}${y}` : '';
  });

  readonly weekday = computed(() => {
    const d = this.parsedSelected();
    return d ? d.toLocaleString('en-US', { weekday: 'long' }) : '';
  });

  // Calendar month 1 and month 2 (dual month display) with explicit signal dependencies
  readonly monthOne = computed(() =>
    this.generateMonth(
      this.viewYear(),
      this.viewMonth(),
      this.selectedDateSig(),
      this.minDateSig(),
      this.maxDateSig(),
      this.rangeStartDateSig(),
      this.rangeEndDateSig()
    )
  );

  readonly monthTwo = computed(() => {
    const nextDate = new Date(this.viewYear(), this.viewMonth() + 1, 1);
    return this.generateMonth(
      nextDate.getFullYear(),
      nextDate.getMonth(),
      this.selectedDateSig(),
      this.minDateSig(),
      this.maxDateSig(),
      this.rangeStartDateSig(),
      this.rangeEndDateSig()
    );
  });

  readonly canGoPrev = computed(() => {
    const minVal = this.minDateSig();
    if (!minVal) return true;
    const min = this.parseDate(minVal);
    if (!min) return true;
    min.setDate(1);
    min.setHours(0, 0, 0, 0);

    const current = new Date(this.viewYear(), this.viewMonth(), 1);
    current.setHours(0, 0, 0, 0);

    return current > min;
  });

  readonly canGoNext = computed(() => {
    const maxVal = this.maxDateSig();
    if (!maxVal) return true;
    const max = this.parseDate(maxVal);
    if (!max) return true;
    max.setDate(1);
    max.setHours(0, 0, 0, 0);

    const nextMonth = new Date(this.viewYear(), this.viewMonth() + 1, 1);
    nextMonth.setHours(0, 0, 0, 0);

    return nextMonth < max;
  });

  ngOnInit(): void {
    this.syncCalendarView();
  }

  syncCalendarView(): void {
    const targetStr = this.selectedDateSig() || this.minDateSig();
    if (targetStr) {
      const d = this.parseDate(targetStr);
      if (d) {
        this.viewYear.set(d.getFullYear());
        this.viewMonth.set(d.getMonth());
      }
    }
  }

  toggleCalendar(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }

    if (this.isOneWay && !this.selectedDateSig()) {
      this.addReturnClicked.emit();
      return;
    }

    if (this.isOpenSig()) {
      this.closeCalendar();
    } else {
      this.openCalendar();
    }
  }

  openCalendar(): void {
    this.syncCalendarView();
    this.canCloseOutside = false;
    setTimeout(() => {
      this.canCloseOutside = true;
    }, 150);

    this.opened.emit();
  }

  closeCalendar(): void {
    this.closed.emit();
  }

  onClickOutside(event: MouseEvent): void {
    if (!this.canCloseOutside || !this.isOpenSig()) return;
    this.closeCalendar();
  }

  prevMonth(event: Event): void {
    event.stopPropagation();
    if (!this.canGoPrev()) return;

    if (this.viewMonth() === 0) {
      this.viewMonth.set(11);
      this.viewYear.update((y) => y - 1);
    } else {
      this.viewMonth.update((m) => m - 1);
    }
  }

  nextMonth(event: Event): void {
    event.stopPropagation();
    if (!this.canGoNext()) return;

    if (this.viewMonth() === 11) {
      this.viewMonth.set(0);
      this.viewYear.update((y) => y + 1);
    } else {
      this.viewMonth.update((m) => m + 1);
    }
  }

  selectDay(day: CalendarDay | null, event: Event): void {
    event.stopPropagation();
    if (!day || day.isDisabled) return;

    // Instantly update internal signal for immediate reactive UI update
    this.selectedDateSig.set(day.dateString);
    this.dateChange.emit(day.dateString);
    this.closeCalendar();
  }

  onRemoveClick(event: Event): void {
    event.stopPropagation();
    this.remove.emit(event);
  }

  private generateMonth(
    year: number,
    month: number,
    selectedDateStr: string,
    minDateStr: string,
    maxDateStr: string,
    rangeStartStrInput: string,
    rangeEndStrInput: string
  ): CalendarMonth {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const totalDays = lastDay.getDate();
    const startWeekDay = firstDay.getDay();

    const title = firstDay.toLocaleString('en-US', { month: 'long', year: 'numeric' });

    const todayStr = this.formatDate(new Date());
    const minDateObj = this.parseDate(minDateStr);
    if (minDateObj) minDateObj.setHours(0, 0, 0, 0);

    const maxDateObj = this.parseDate(maxDateStr);
    if (maxDateObj) maxDateObj.setHours(23, 59, 59, 999);

    const currentSelected = this.parseDate(selectedDateStr);
    const rangeStart = this.parseDate(
      rangeStartStrInput || (rangeEndStrInput && currentSelected ? selectedDateStr : null)
    );
    const rangeEnd = this.parseDate(
      rangeEndStrInput || (rangeStartStrInput && currentSelected ? selectedDateStr : null)
    );

    if (rangeStart) rangeStart.setHours(0, 0, 0, 0);
    if (rangeEnd) rangeEnd.setHours(0, 0, 0, 0);

    const rangeStartFormatted = rangeStart ? this.formatDate(rangeStart) : '';
    const rangeEndFormatted = rangeEnd ? this.formatDate(rangeEnd) : '';

    const days: (CalendarDay | null)[] = [];

    // Empty padding slots before day 1
    for (let i = 0; i < startWeekDay; i++) {
      days.push(null);
    }

    // Days 1 through totalDays
    for (let d = 1; d <= totalDays; d++) {
      const date = new Date(year, month, d);
      date.setHours(0, 0, 0, 0);
      const dateString = this.formatDate(date);

      let isDisabled = false;
      if (minDateObj && date < minDateObj) {
        isDisabled = true;
      }
      if (maxDateObj && date > maxDateObj) {
        isDisabled = true;
      }

      const isSelected = dateString === selectedDateStr;
      const isToday = dateString === todayStr;

      let isInRange = false;
      if (rangeStart && rangeEnd && rangeStart < rangeEnd) {
        if (date > rangeStart && date < rangeEnd) {
          isInRange = true;
        }
      }

      const isRangeStart = !!rangeStartFormatted && dateString === rangeStartFormatted;
      const isRangeEnd = !!rangeEndFormatted && dateString === rangeEndFormatted;

      days.push({
        date,
        dateString,
        dayNumber: d,
        isCurrentMonth: true,
        isToday,
        isDisabled,
        isSelected,
        isInRange,
        isRangeStart,
        isRangeEnd
      });
    }

    return { year, month, title, days };
  }

  parseDate(val: string | Date | null | undefined): Date | null {
    if (!val) return null;
    if (val instanceof Date) {
      return isNaN(val.getTime()) ? null : new Date(val.getFullYear(), val.getMonth(), val.getDate());
    }
    const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(val);
    if (match) {
      const year = parseInt(match[1], 10);
      const month = parseInt(match[2], 10) - 1;
      const day = parseInt(match[3], 10);
      return new Date(year, month, day);
    }
    const d = new Date(val);
    return isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  formatDate(d: Date): string {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
