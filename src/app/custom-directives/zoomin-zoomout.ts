import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appZoominZoomout]',
})
export class ZoominZoomout {

  constructor(private ele:ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.ele.nativeElement.style.transform = 'scale(100%,110%)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.ele.nativeElement.style.transform = 'scale(100%)';
  }

}
