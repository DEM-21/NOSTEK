/*
 * Informations légales de NOSTEK : source unique.
 
 */

export type Host = {
  role: string;
  name: string;
  address: string;
  phone: string;
};

export const legalInfo = {
  brandName: "NOSTEK",

  // Identité de l'éditeur (vous)
  ownerName: "À COMPLÉTER : prénom et nom",
  status: "Entrepreneur individuel (EI), micro-entrepreneur",
  address: "À COMPLÉTER : adresse professionnelle",
  email: "À COMPLÉTER : e-mail de contact",
  phone: "À COMPLÉTER : numéro de téléphone",
  siret: "À COMPLÉTER : numéro SIRET (après immatriculation)",

  // Hébergeurs : un par service qui héberge une partie du projet
  hosts: [
    {
      role: "Site web (partie visible)",
      name: "À COMPLÉTER : nom de l'hébergeur du site",
      address: "À COMPLÉTER : adresse de l'hébergeur",
      phone: "À COMPLÉTER : téléphone de l'hébergeur",
    },
    {
      role: "Serveur d'envoi des messages du formulaire",
      name: "À COMPLÉTER : nom de l'hébergeur du backend",
      address: "À COMPLÉTER : adresse de l'hébergeur",
      phone: "À COMPLÉTER : téléphone de l'hébergeur",
    },
  ] satisfies Host[],

  // Données personnelles
  retention: "3 ans", // durée de conservation des demandes : à confirmer
  emailProvider: "Resend", // service qui transmet les messages du formulaire

  // À mettre à jour à chaque modification des pages
  lastUpdated: "1er décembre 2026",
};