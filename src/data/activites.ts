export type Activite = {
id: string;
nom: string;
capacite: number;
inscris: number;
Restants: number;
};
export const activites: Activite[] = [
{ id: 'a1', nom: 'Atelier Expo', capacite: 12,inscris: 9, Restantes: 3 },
{ id: 'a2', nom: 'Initiation Git', capacite: 18,inscris: 18, Restantes: 0 },
{ id: 'a3', nom: 'Conférence IA', capacite: 60,inscris: 45, Restantes: 15},
{ id: 'a4', nom: 'Visite laboratoire', capacite: 15,inscris: 12, Restantes: 3 },
{ id: 'a5', nom: 'UX mobile', capacite: 20,inscris: 11, Restantes: 9 },
{ id: 'a6', nom: 'Forum stages', capacite: 80,inscris: 70, Restantrs: 10 },
];
