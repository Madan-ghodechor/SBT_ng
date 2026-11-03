import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

@Directive({
  selector: '[appImageFallback]',
  standalone: true
})
export class ImageFallbackDirective {
  private readonly elementRef = inject<ElementRef<HTMLImageElement>>(ElementRef);

  @Input() appImageFallback = 'assets/images/placeholder.png';

  @HostListener('error')
  onError(): void {
    const img = this.elementRef.nativeElement;
    if (img.src !== this.appImageFallback) {
      img.src = this.appImageFallback;
    }
  }
}
