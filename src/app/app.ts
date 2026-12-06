import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Cart } from './cart';
import { Icon } from './icon';
import { prix } from './menu.data';
import { ADRESSE, HORAIRES, WHATSAPP } from './config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: { '(window:keydown.escape)': 'open.set(false)' }
})
export class App {
  cart = inject(Cart);
  open = signal(false);
  prix = prix;
  adresse = ADRESSE;
  horaires = HORAIRES;
  wa = `https://wa.me/${WHATSAPP}`;
}
