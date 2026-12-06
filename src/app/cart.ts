import { Injectable, computed, signal } from '@angular/core';
import { PLATS, prix } from './menu.data';
import { WHATSAPP } from './config';

interface Line { key: string; id: string; opts: string[]; qty: number }

@Injectable({ providedIn: 'root' })
export class Cart {
  readonly lines = signal<Line[]>([]);
  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly detail = computed(() =>
    this.lines().map(l => {
      const p = PLATS.find(x => x.id === l.id)!;
      return { ...l, p, sous: p.prix * l.qty };
    }));
  readonly total = computed(() => this.detail().reduce((n, l) => n + l.sous, 0));
  readonly whatsappUrl = computed(() => {
    const rows = this.detail().map(l =>
      `- ${l.qty} x ${l.p.nom}${l.opts.length ? ' (' + l.opts.join(', ') + ')' : ''} : ${prix(l.sous)}`);
    const msg = `Bonjour TchopMo, je souhaite commander :\n${rows.join('\n')}\nTotal : ${prix(this.total())}`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  });

  add(id: string, opts: string[] = []) {
    const key = id + '|' + [...opts].sort().join(',');
    this.lines.update(l => l.some(x => x.key === key)
      ? l.map(x => (x.key === key ? { ...x, qty: x.qty + 1 } : x))
      : [...l, { key, id, opts, qty: 1 }]);
  }
  inc(key: string) { this.lines.update(l => l.map(x => (x.key === key ? { ...x, qty: x.qty + 1 } : x))); }
  dec(key: string) {
    this.lines.update(l => l.flatMap(x => (x.key !== key ? [x] : x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : [])));
  }
  clear() { this.lines.set([]); }
}
