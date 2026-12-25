import type { Localized } from "../preferences/types";

export interface Certification {
  id: string;
  title: Localized<string>;
  issuer: Localized<string>;
  url: string;
}

export const certifications: Certification[] = [
  {
    id: "efset",
    title: { en: "EF Standard English Test", es: "EF Standard English Test" },
    issuer: { en: "EFSET — C2 Proficiency", es: "EFSET — C2 Proficiente" },
    url: "https://cert.efset.org/tcPa8L",
  },
  {
    id: "cs50x",
    title: { en: "Computer Science — CS50x", es: "Ciencias de la Computación — CS50x" },
    issuer: { en: "Harvard University", es: "Universidad de Harvard" },
    url: "https://certificates.cs50.io/31f7f89e-7a94-4c88-9509-44d216119600.pdf",
  },
  {
    id: "coderhouse-backend",
    title: { en: "Backend Programming Course", es: "Curso de Programación Backend" },
    issuer: { en: "Coderhouse", es: "Coderhouse" },
    // The issuer's verification domain is gone, so this opens the local copy.
    url: "/img/cert-coderhouse.png",
  },
];
