import { Component, computed, signal } from '@angular/core';
import { FACEBOOK, WHATSAPP } from '../config';
import { Icon } from '../icon';
import { Reveal } from '../reveal';

@Component({
    selector: 'app-avis-espace',
    imports: [Icon, Reveal],
    templateUrl: './avis-espace.html',
    styleUrl: './avis-espace.css'
})
export class AvisEspace {
    readonly facebook = FACEBOOK;
    readonly notes = [1, 2, 3, 4, 5];
    nom = signal('');
    note = signal(0);
    texte = signal('');
    essaye = signal(false);

    erreur = computed(() =>
        !this.nom().trim() ? 'Indiquez votre nom.' : !this.note() ? 'Choisissez une note.' : '');

    val(e: Event) { return (e.target as HTMLInputElement).value; }

    envoyer(e: Event) {
        e.preventDefault();
        this.essaye.set(true);
        if (this.erreur()) return;
        const l = ['Bonjour TchopMo, voici mon avis :', `Nom : ${this.nom().trim()}`, `Note : ${this.note()}/5`];
        if (this.texte().trim()) l.push(`Avis : ${this.texte().trim()}`);
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(l.join('\n'))}`, '_blank', 'noopener');
    }
}