import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AVIS } from '../avis.data';
import { Cart } from '../cart';
import { Icon } from '../icon';
import { PLATS, Plat, prix } from '../menu.data';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, Icon, Reveal],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil {
  private cart = inject(Cart);
  readonly prix = prix;
  readonly selection = ['ndole', 'poulet-dg', 'thieb', 'yassa'].map(id => PLATS.find(p => p.id === id)!);
  readonly stats = [
    { n: '2018', l: 'Année de création' },
    { n: String(PLATS.length), l: 'Plats à la carte' },
    { n: '4', l: 'Pays à l\'honneur' }
  ];
  readonly points = [
    { icon: 'leaf', titre: 'Qualité', texte: 'Produits choisis' },
    { icon: 'clock', titre: 'Rapidité', texte: 'Service efficace' },
    { icon: 'utensils', titre: 'Ambiance', texte: 'Table chaleureuse' }
  ];
  readonly avis = AVIS;
  readonly etoiles = [1, 2, 3, 4, 5];
  actif = signal(1);
  added = signal<string | null>(null);
  private t?: ReturnType<typeof setTimeout>;

  add(p: Plat) {
    this.cart.add(p.id);
    this.added.set(p.id);
    clearTimeout(this.t);
    this.t = setTimeout(() => this.added.set(null), 1100);
  }
  go(d: number) { this.actif.update(i => (i + d + this.avis.length) % this.avis.length); }
}
