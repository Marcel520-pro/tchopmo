export type Cat = 'entrees' | 'plats' | 'desserts' | 'boissons';
export interface Plat {
  id: string; nom: string; prix: number; cat: Cat; pays?: string; img?: string;
  desc: string; allergenes: string[]; options: string[];
}

export const CATS: { id: Cat; label: string; icon: string }[] = [
  { id: 'entrees', label: 'Entrées', icon: 'leaf' },
  { id: 'plats', label: 'Plats', icon: 'utensils' },
  { id: 'desserts', label: 'Desserts', icon: 'cake' },
  { id: 'boissons', label: 'Boissons', icon: 'cup' }
];

export const prix = (n: number) => n.toLocaleString('fr-FR') + ' FCFA';

const P = 'Piment à part';
const e = (id: string, nom: string, prix: number, desc: string, allergenes: string[] = [], img?: string): Plat =>
  ({ id, nom, prix, cat: 'entrees', desc, allergenes, options: [P], img });
const p = (pays: string, id: string, nom: string, prix: number, img: string | undefined, desc: string, allergenes: string[] = []): Plat =>
  ({ id, nom, prix, cat: 'plats', pays, img, desc, allergenes, options: [P, 'Sans oignon'] });
const d = (id: string, nom: string, prix: number, desc: string, allergenes: string[] = [], img?: string): Plat =>
  ({ id, nom, prix, cat: 'desserts', desc, allergenes, options: [], img });
const b = (id: string, nom: string, prix: number, desc: string, img?: string): Plat =>
  ({ id, nom, prix, cat: 'boissons', desc, allergenes: [], options: ['Bien frais'], img });

export const PLATS: Plat[] = [
  e('salade-avocat', 'Salade d\'avocat', 2000, 'Avocat, tomate, oignon rouge et vinaigrette citronnée.', [], 'avocat'),
  e('accras', 'Accras de haricots', 1500, 'Beignets de haricots croustillants dehors, moelleux dedans.', [], 'accras'),
  e('pastels', 'Pastels au poisson', 2000, 'Chaussons frits farcis au poisson épicé.', ['Gluten', 'Poisson'], 'pastels'),
  e('brochettes', 'Brochettes de bœuf', 2500, 'Bœuf grillé au charbon, servi avec oignons et tomates.', [], 'p23'),

  p('Cameroun', 'ndole', 'Ndolé', 5000, 'p33', 'Feuilles amères mijotées avec des arachides, accompagnées de plantain.', ['Arachide']),
  p('Cameroun', 'poulet-dg', 'Poulet DG', 6500, 'p28', 'Poulet sauté avec plantains mûrs et légumes colorés.'),
  p('Cameroun', 'eru', 'Eru', 4500, 'p14', 'Feuilles d\'eru et waterleaf, servies avec du fufu.'),
  p('Cameroun', 'koki', 'Koki', 3500, 'p21', 'Pâté vapeur de haricots, parfumé à l\'huile de palme.'),

  p('Sénégal', 'thieb', 'Thiéboudienne', 5500, 'p29', 'Riz rouge au poisson et aux légumes, le plat national.', ['Poisson']),
  p('Sénégal', 'yassa', 'Yassa poulet', 5000, 'p35', 'Poulet mariné au citron et aux oignons caramélisés.'),
  p('Sénégal', 'mafe', 'Mafé', 4500, 'p31', 'Ragoût à la sauce d\'arachide, servi avec du riz.', ['Arachide']),
  p('Sénégal', 'thiou', 'Thiou', 4500, 'p30', 'Plat mijoté en sauce tomate, accompagné de riz blanc.'),

  p('Côte d\'Ivoire', 'attieke', 'Attiéké poisson', 5500, 'p17', 'Semoule de manioc, poisson braisé et sauces pimentées.', ['Poisson']),
  p('Côte d\'Ivoire', 'alloco', 'Alloco poisson', 5000, 'p18', 'Bananes plantains frites et poisson grillé.', ['Poisson']),
  p('Côte d\'Ivoire', 'kedjenou', 'Kedjenou de poulet', 5500, 'p19', 'Poulet mijoté lentement avec légumes et épices.'),
  p('Côte d\'Ivoire', 'foutou', 'Foutou sauce graine', 5000, 'p15', 'Boule de foutou et sauce graine de palme à la viande.'),

  p('Congo', 'moambe', 'Poulet à la moambe', 5500, 'p34', 'Poulet en sauce de noix de palme, avec du riz.'),
  p('Congo', 'saka', 'Saka-saka', 4000, 'saka', 'Feuilles de manioc pilées et mijotées.'),
  p('Congo', 'liboke', 'Liboké de poisson', 6000, 'p24', 'Poisson cuit en papillote de feuilles de bananier.', ['Poisson']),
  p('Congo', 'fumbwa', 'Fumbwa', 4500, 'p27', 'Feuilles de fumbwa en sauce, servies avec du manioc.', ['Arachide']),

  p('Autres spécialités', 'okok', 'Okok', 4500, 'p20', 'Feuilles d\'okok finement coupées, mijotées à l\'arachide.', ['Arachide']),
  p('Autres spécialités', 'mbongo', 'Mbongo tchobi', 6000, 'p16', 'Sauce noire aux épices, servie avec du poisson et du plantain.', ['Poisson']),
  p('Autres spécialités', 'domoda', 'Domoda', 5000, 'p25', 'Ragoût d\'arachide et de potiron, avec du riz.', ['Arachide']),
  p('Autres spécialités', 'caldou', 'Caldou', 6000, 'p13', 'Poisson en bouillon citronné, servi sur du riz.', ['Poisson']),
  p('Autres spécialités', 'garba', 'Garba', 4000, undefined, 'Attiéké et thon frit, le classique des rues d\'Abidjan.', ['Poisson']),
  p('Autres spécialités', 'madesu', 'Madesu', 4500, 'p26', 'Haricots mijotés en sauce tomate.'),

  d('fruits', 'Salade de fruits frais', 1500, 'Fruits de saison coupés à la commande.', [], 'fruits'),
  d('thiakry', 'Thiakry', 1500, 'Semoule de mil au lait caillé sucré.', ['Lait'], 'thiakry'),
  d('beignets', 'Beignets à la noix de coco', 1000, 'Beignets dorés parfumés à la noix de coco.', ['Gluten'], 'beignets'),
  d('gateau', 'Gâteau à la banane', 2000, 'Gâteau moelleux à la banane mûre.', ['Gluten', 'Œuf', 'Lait'], 'gateau'),

  b('bissap', 'Jus de foléré (bissap)', 1000, 'Infusion glacée de fleurs d\'hibiscus.', 'bissap'),
  b('gingembre', 'Jus de gingembre', 1000, 'Gingembre frais pressé, légèrement piquant.', 'gingembre'),
  b('ananas', 'Jus d\'ananas frais', 1500, 'Ananas pressé à la commande.', 'ananas'),
  b('eau', 'Eau minérale', 500, 'Bouteille d\'eau minérale.', 'eau')
];
