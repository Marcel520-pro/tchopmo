import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon';
import { Reveal } from '../reveal';

// PROVISOIRE : textes à valider ou à remplacer par ceux du restaurant
@Component({
  selector: 'app-histoire',
  imports: [Icon, Reveal, RouterLink],
  templateUrl: './histoire.html',
  styleUrl: './histoire.css'
})
export class Histoire {
  readonly points = [
    { icon: 'leaf', titre: 'Qualité', texte: 'Des produits choisis avec soin et des recettes respectées.' },
    { icon: 'clock', titre: 'Rapidité', texte: 'Un service efficace, sur place, en livraison ou en traiteur.' },
    { icon: 'utensils', titre: 'Ambiance', texte: 'Une table chaleureuse où l\'on partage les plats d\'Afrique.' }
  ];
}
