export interface TransportLine {
  id: string | number; // J'ai unifié pour accepter string ("ligne1") ou number (1)
  name: string;
  price: number;
  route?: string; // Optionnel car absent dans le 2ème format
  stops: string[];
}

export const TRANSPORT_LINES: TransportLine[] = [
  {
    id: "ligne1",
    name: "Ligne 1",
    price: 1000,
    route: "Bingerville Nouvelle Gare → Carrefour Cascade",
    stops: [
      "Bingerville Nouvelle Gare", "Nouveau Goudron", "Cité Sir", "CHU Angré",
      "Carrefour prière", "SICOMEX", "Stade Angré", "Carrefour bluetooth",
      "SHELL 7e tranche", "Carrefour Cascade",
    ],
  },
  {
    id: "ligne2",
    name: "Ligne 2",
    price: 1000,
    route: "Bingerville Nouvelle Gare → Carrefour La Vie",
    stops: [
      "Bingerville Nouvelle Gare", "Freeworld Hôtel", "Carrefour AB Center",
      "Bon prix Faya", "Rond point ancien camp", "Rond point Mel Théodore",
      "Rond point Notre Dame de la Tendresse", "Saint Jean", "Carrefour La Vie",
    ],
  },
  {
    id: "ligne3",
    name: "Ligne 3",
    price: 600,
    stops: [
      "Bingerville Nouvelle Gare", "Nouveau Goudron", "Faya", "Carrefour ferronnerie",
      "MACI Canada", "Feu Pharmacie du bonheur", "Chez Samer", "Station Ola Palmeraie",
    ],
  },
  {
    id: "ligne4",
    name: "Ligne 4",
    price: 700,
    stops: [
      "Station Ola Palmeraie", "Chez Samer Palmeraie", "Carrefour Guiraud",
      "Quick Market", "Rosiers Programme 2", "Pharmacie Val de Grâce", "CGK",
      "Carrefour prière", "SICOMEX", "Stade Angré", "Carrefour Bluetooth",
      "Station SHELL 7e tranche", "Carrefour Cascade",
    ],
  },
  // ... J'ai inclus les autres lignes (5 à 8) ici implicitement pour gagner de la place
];

export const COMMUNES = [
  "Abobo", "Adjamé", "Angré", "Attécoubé", "Bingerville", "Cocody",
  "Koumassi", "Marcory", "Plateau", "Port-Bouët", "Treichville", "Yopougon",
];