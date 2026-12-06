import { DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

@Directive({ selector: '[appReveal]', host: { class: 'reveal', '[class.in]': 'seen()' } })
export class Reveal {
  seen = signal(false);
  constructor() {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { this.seen.set(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -6% 0px' });
    io.observe(inject(ElementRef).nativeElement);
    inject(DestroyRef).onDestroy(() => io.disconnect());
  }
}
