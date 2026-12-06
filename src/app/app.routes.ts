import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Carte } from './carte/carte';
import { Galerie } from './galerie/galerie';
import { Histoire } from './histoire/histoire';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'TchopMo, saveurs d\'Afrique' },
  { path: 'carte', component: Carte, title: 'La carte, TchopMo' },
  { path: 'galerie', component: Galerie, title: 'Galerie et avis, TchopMo' },
  { path: 'histoire', component: Histoire, title: 'Notre histoire, TchopMo' },
  { path: 'contact', component: Contact, title: 'Contact et réservation, TchopMo' },
  { path: '**', redirectTo: '' }
];
