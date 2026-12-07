import { describe, it, expect } from "vitest";
import {
  aujourdhui, estDateValide, formaterDate, texteDate, categories,
  filtrerParCategorie, trierParDate, evenementsAVenir, evenementsPasses,
  rechercher, trouverParId,
} from "../src/js/utils.js";

const EVENTS = [
  { id: 1, titre: "Séminaire IA", categorie: "Séminaire", date: "2026-01-12", lieu: "Salle AS1", intervenant: "Pr. Alami" },
  { id: 2, titre: "Hackathon", categorie: "Hackathon", date: "2026-12-21", dateFin: "2026-12-22", lieu: "ENSIAS, Rabat" },
  { id: 3, titre: "Bootcamp", categorie: "Bootcamp", date: "2026-01-04", recurrence: "Chaque dimanche", lieu: "Code 212" },
  { id: 4, titre: "Portes ouvertes", categorie: "Portes ouvertes", date: "2026-11-03", dateFin: "2026-11-05", lieu: "FSA" },
];

describe("dates", () => {
  it("aujourdhui renvoie YYYY-MM-DD", () => {
    expect(aujourdhui(new Date(2026, 0, 5))).toBe("2026-01-05");
  });

  it("estDateValide accepte une vraie date et refuse le reste", () => {
    expect(estDateValide("2026-12-21")).toBe(true);
    expect(estDateValide("2026-02-30")).toBe(false);
    expect(estDateValide("21/12/2026")).toBe(false);
    expect(estDateValide(undefined)).toBe(false);
  });

  it("formaterDate écrit la date en français", () => {
    expect(formaterDate("2026-12-21")).toBe("21 décembre 2026");
    expect(formaterDate("2026-01-05")).toBe("5 janvier 2026");
    expect(formaterDate("n'importe quoi")).toBe("Date inconnue");
  });

  it("texteDate gère la date de fin et la récurrence", () => {
    expect(texteDate(EVENTS[0])).toBe("12 janvier 2026");
    expect(texteDate(EVENTS[1])).toBe("Du 21 décembre 2026 au 22 décembre 2026");
    expect(texteDate(EVENTS[2])).toBe("Chaque dimanche");
  });
});

describe("filtres et tri", () => {
  it("categories renvoie une liste unique et triée", () => {
    expect(categories(EVENTS)).toEqual(["Bootcamp", "Hackathon", "Portes ouvertes", "Séminaire"]);
  });

  it("filtrerParCategorie", () => {
    expect(filtrerParCategorie(EVENTS, "Hackathon").map((e) => e.id)).toEqual([2]);
    expect(filtrerParCategorie(EVENTS, "toutes")).toHaveLength(4);
    expect(filtrerParCategorie(EVENTS, "Inexistante")).toEqual([]);
    expect(filtrerParCategorie([], "Hackathon")).toEqual([]);
  });

  it("trierParDate croissant et décroissant sans modifier l'original", () => {
    const copie = [...EVENTS];
    expect(trierParDate(EVENTS).map((e) => e.id)).toEqual([3, 1, 4, 2]);
    expect(trierParDate(EVENTS, "desc").map((e) => e.id)).toEqual([2, 4, 1, 3]);
    expect(EVENTS).toEqual(copie);
  });

  it("à venir / passés selon la date de référence", () => {
    const ref = "2026-12-06";
    expect(evenementsAVenir(EVENTS, ref).map((e) => e.id)).toEqual([2, 3]);
    expect(evenementsPasses(EVENTS, ref).map((e) => e.id)).toEqual([1, 4]);
  });

  it("un événement sur plusieurs jours reste à venir jusqu'à sa date de fin", () => {
    expect(evenementsAVenir(EVENTS, "2026-11-04").map((e) => e.id)).toContain(4);
  });

  it("rechercher ignore la casse et les accents", () => {
    expect(rechercher(EVENTS, "seminaire").map((e) => e.id)).toEqual([1]);
    expect(rechercher(EVENTS, "RABAT").map((e) => e.id)).toEqual([2]);
    expect(rechercher(EVENTS, "  ")).toHaveLength(4);
  });

  it("trouverParId accepte un nombre ou une chaîne", () => {
    expect(trouverParId(EVENTS, "2").titre).toBe("Hackathon");
    expect(trouverParId(EVENTS, 99)).toBeUndefined();
  });
});
