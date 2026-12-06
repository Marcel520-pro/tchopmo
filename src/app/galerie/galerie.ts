import { Component, computed, signal } from '@angular/core';
import { PLATS } from '../menu.data';
import { Icon } from '../icon';
import { Reveal } from '../reveal';
import { DIMS } from './dims';
import { AVIS } from '../avis.data';
import { AvisEspace } from '../avis-espace/avis-espace';

@Component({
  selector: 'app-galerie',
  imports: [Icon, Reveal, AvisEspace],
  templateUrl: './galerie.html',
  styleUrl: './galerie.css',
  host: { '(window:keydown)': 'key($event)' }
})
export class Galerie {
  readonly avis = AVIS;
  readonly etoiles = [1, 2, 3, 4, 5];
  readonly photos = PLATS.filter(p => p.img).map(p => ({
    img: p.img!, nom: p.nom, ratio: DIMS[p.img!][0] + ' / ' + DIMS[p.img!][1]
  }));
  isOpen = signal(false);
  cur = signal(0);
  current = computed(() => this.photos[this.cur()]);

  show(i: number) { this.cur.set(i); this.isOpen.set(true); }
  close() { this.isOpen.set(false); }
  next() { this.cur.update(i => (i + 1) % this.photos.length); }
  prev() { this.cur.update(i => (i - 1 + this.photos.length) % this.photos.length); }
  key(e: KeyboardEvent) {
    if (!this.isOpen()) return;
    if (e.key === 'Escape') this.close();
    else if (e.key === 'ArrowRight') this.next();
    else if (e.key === 'ArrowLeft') this.prev();
  }
}