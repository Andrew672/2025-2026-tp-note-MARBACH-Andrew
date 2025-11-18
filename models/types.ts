export interface Annonce {
  id: string;
  email: string;
  poste: string;
  entreprise: string;
  ville: string;
  codePostal: string | null;
  rue: string;
  numeroRue: string;
  entreprisePhoto: string;
  description: string;
  date: string;
  telephone: string;
  salaireAnnuel: number;
}
