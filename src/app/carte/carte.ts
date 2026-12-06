import { Component, ElementRef, afterNextRender, computed, inject, signal, viewChild, viewChildren } from '@angular/core';
import { CATS, Cat, PLATS, Plat, prix } from '../menu.data';
import { Cart } from '../cart';
import { Icon } from '../icon';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-carte',
  imports: [Icon, Reveal],
  templateUrl: './carte.html',
  styleUrl: './carte.css',
  host: { '(window:keydown.escape)': 'close()', '(window:resize)': 'moveIndicator()' }
})
export class Carte {
  readonly cats = CATS;
  readonly prix = prix;
  private cart = inject(Cart);

  active = signal<Cat>('entrees');   // onglet surligné tout de suite
  cat = signal<Cat>('entrees');      // contenu affiché (après le fondu)
  leaving = signal(false);
  added = signal<string | null>(null);
  shown = signal<Plat | null>(null);
  isOpen = signal(false);
  chosen = signal<string[]>([]);
  ind = signal({ x: 0, w: 0 });

  tabs = viewChildren<ElementRef<HTMLElement>>('tab');
  closeBtn = viewChild<ElementRef<HTMLElement>>('closeBtn');
  private t?: ReturnType<typeof setTimeout>;
  private a?: ReturnType<typeof setTimeout>;

  groups = computed(() => {
    const m = new Map<string, Plat[]>();
    for (const p of PLATS.filter(x => x.cat === this.cat())) {
      const k = p.pays ?? '';
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push(p);
    }
    return [...m].map(([nom, items]) => ({ nom, items }));
  });

  constructor() { afterNextRender(() => this.moveIndicator()); }

  icone(c: Cat) { return CATS.find(x => x.id === c)!.icon; }

  moveIndicator() {
    const i = CATS.findIndex(c => c.id === this.active());
    const el = this.tabs()[i]?.nativeElement;
    if (el) this.ind.set({ x: el.offsetLeft, w: el.offsetWidth });
  }

  select(c: Cat) {
    if (c === this.active()) return;
    this.active.set(c);
    this.moveIndicator();
    clearTimeout(this.t);
    this.leaving.set(true);
    this.t = setTimeout(() => { this.cat.set(c); this.leaving.set(false); }, 120);
  }

  flash(id: string) {
    this.added.set(id);
    clearTimeout(this.a);
    this.a = setTimeout(() => this.added.set(null), 1100);
  }

  add(p: Plat, ev: Event) {
    ev.stopPropagation();
    this.cart.add(p.id);
    this.flash(p.id);
  }

  openDetail(p: Plat) {
    this.shown.set(p);
    this.chosen.set([]);
    this.isOpen.set(true);
    setTimeout(() => this.closeBtn()?.nativeElement.focus(), 60);
  }

  close() { this.isOpen.set(false); }

  toggle(o: string) {
    this.chosen.update(l => (l.includes(o) ? l.filter(x => x !== o) : [...l, o]));
  }

  addFromDrawer() {
    const p = this.shown();
    if (!p) return;
    this.cart.add(p.id, this.chosen());
    this.flash(p.id);
    setTimeout(() => this.close(), 700);
  }
}
