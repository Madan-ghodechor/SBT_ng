import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  QueryList,
  SimpleChanges,
  ViewChildren,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type ServiceTabId = 'flights' | 'hotels' | 'cabs' | 'buses' | string;

export interface ServiceTabItem {
  id: string;
  name: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-services-bar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services-bar.component.html',
  styleUrl: './services-bar.component.scss'
})
export class ServicesBarComponent implements AfterViewInit, OnChanges {
  @Input() activeService: string = 'flights';
  @Input() inlineTabs: string[] = [];
  @Output() serviceSelected = new EventEmitter<string>();

  @ViewChildren('tabLink') tabLinks!: QueryList<ElementRef<HTMLElement>>;

  readonly sliderLeft = signal<number>(5);
  readonly sliderRight = signal<number>(0);
  readonly sliderReady = signal<boolean>(false);
  readonly slideDirection = signal<'forward' | 'backward'>('forward');
  private prevIndex = 0;

  readonly services: ServiceTabItem[] = [
    { id: 'flights', name: 'Flights', route: '/', icon: 'assets/icons/flights.svg' },
    { id: 'hotels', name: 'Hotels', route: '/hotels', icon: 'assets/icons/hotels.svg' },
    { id: 'cabs', name: 'Cabs', route: '/offers', icon: 'assets/icons/cabs.svg' },
    { id: 'buses', name: 'Buses', route: '/offers', icon: 'assets/icons/buses.svg' }
  ];

  ngAfterViewInit(): void {
    setTimeout(() => this.updateSlider(), 0);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['activeService'] && !changes['activeService'].firstChange) {
      setTimeout(() => this.updateSlider(), 0);
    }
  }

  isInlineTab(serviceId: string): boolean {
    return this.inlineTabs.includes(serviceId);
  }

  onTabClick(event: Event, service: ServiceTabItem): void {
    if (this.isInlineTab(service.id)) {
      event.preventDefault();
      this.serviceSelected.emit(service.id);
    }
  }

  private updateSlider(): void {
    if (!this.tabLinks) return;
    const idx = Math.max(0, this.services.findIndex((s) => s.id === this.activeService));
    this.slideDirection.set(idx >= this.prevIndex ? 'forward' : 'backward');
    this.prevIndex = idx;

    const el = this.tabLinks.toArray()[idx]?.nativeElement;
    const nav = el?.parentElement;
    if (!el || !nav) return;

    this.sliderLeft.set(el.offsetLeft);
    this.sliderRight.set(Math.max(0, nav.clientWidth - (el.offsetLeft + el.offsetWidth)));
    this.sliderReady.set(true);
  }
}
