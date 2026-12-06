import { Component, computed, signal } from '@angular/core';
import { ADRESSE, HORAIRES, WHATSAPP } from '../config';
import { Icon } from '../icon';
import { Reveal } from '../reveal';

type Objet = 'table' | 'traiteur' | 'question';
const LIBELLES: Record<Objet, string> = {
  table: 'Réservation de table',
  traiteur: 'Commande traiteur',
  question: 'Question'
};

@Component({
  selector: 'app-contact',
  imports: [Icon, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  readonly adresse = ADRESSE;
  readonly horaires = HORAIRES;
  readonly wa = `https://wa.me/${WHATSAPP}`;
  readonly today = new Date().toISOString().slice(0, 10);
  readonly objets = (Object.keys(LIBELLES) as Objet[]).map(id => ({ id, label: LIBELLES[id] }));

  nom = signal('');
  objet = signal<Objet>('table');
  date = signal('');
  heure = signal('');
  personnes = signal(2);
  message = signal('');
  essaye = signal(false);

  erreurs = computed(() => {
    const e: string[] = [];
    if (!this.nom().trim()) e.push('Indiquez votre nom.');
    if (this.objet() === 'question') {
      if (!this.message().trim()) e.push('Écrivez votre message.');
    } else {
      if (!this.date()) e.push('Choisissez une date.');
      if (!this.heure()) e.push('Choisissez une heure.');
      if (this.personnes() < 1) e.push('Indiquez le nombre de personnes.');
    }
    return e;
  });

  val(ev: Event) { return (ev.target as HTMLInputElement).value; }

  envoyer(ev: Event) {
    ev.preventDefault();
    this.essaye.set(true);
    if (this.erreurs().length) return;
    const l = [`Bonjour TchopMo, je suis ${this.nom().trim()}.`, LIBELLES[this.objet()]];
    if (this.objet() !== 'question') {
      l.push(`Date : ${this.date()}`, `Heure : ${this.heure()}`, `Personnes : ${this.personnes()}`);
    }
    if (this.message().trim()) l.push(`Message : ${this.message().trim()}`);
    window.open(`${this.wa}?text=${encodeURIComponent(l.join('\n'))}`, '_blank', 'noopener');
  }
}
