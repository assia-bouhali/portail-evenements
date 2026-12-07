// Valide le fichier de données réel avant chaque déploiement.
// Si quelqu'un ajoute un événement mal formé, ce test échoue
// et le pipeline bloque la publication.
import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { estDateValide } from "../src/js/utils.js";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const brut = readFileSync(join(racine, "data", "events.json"), "utf-8");

const CHAMPS_OBLIGATOIRES = ["id", "titre", "categorie", "date", "lieu", "description", "image"];

describe("data/events.json", () => {
  let events;

  it("est un JSON valide contenant une liste non vide", () => {
    events = JSON.parse(brut);
    expect(Array.isArray(events)).toBe(true);
    expect(events.length).toBeGreaterThan(0);
  });

  it("chaque événement a tous les champs obligatoires", () => {
    for (const ev of JSON.parse(brut)) {
      for (const champ of CHAMPS_OBLIGATOIRES) {
        expect(ev[champ], `événement ${ev.id ?? "?"} : champ "${champ}" manquant`).toBeTruthy();
      }
    }
  });

  it("les identifiants sont des entiers uniques", () => {
    const ids = JSON.parse(brut).map((e) => e.id);
    ids.forEach((id) => expect(Number.isInteger(id), `id invalide : ${id}`).toBe(true));
    expect(new Set(ids).size, "identifiants en double").toBe(ids.length);
  });

  it("les dates sont valides (YYYY-MM-DD) et la fin n'est pas avant le début", () => {
    for (const ev of JSON.parse(brut)) {
      expect(estDateValide(ev.date), `événement ${ev.id} : date invalide "${ev.date}"`).toBe(true);
      if (ev.dateFin) {
        expect(estDateValide(ev.dateFin), `événement ${ev.id} : dateFin invalide`).toBe(true);
        expect(ev.dateFin >= ev.date, `événement ${ev.id} : dateFin avant date`).toBe(true);
      }
    }
  });

  it("chaque image référencée existe dans src/", () => {
    for (const ev of JSON.parse(brut)) {
      expect(existsSync(join(racine, ev.image)), `image manquante : ${ev.image}`).toBe(true);
    }
  });
});
