// Fonctions "pures" du portail : elles ne touchent pas à la page,
// ce qui permet de les tester avec Vitest (voir tests/utils.test.js).

const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** Date du jour au format YYYY-MM-DD (heure locale). */
export function aujourdhui(d = new Date()) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const jj = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${jj}`;
}

/** Vrai si la chaîne est une date valide au format YYYY-MM-DD. */
export function estDateValide(iso) {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const [a, m, j] = iso.split("-").map(Number);
  const d = new Date(Date.UTC(a, m - 1, j));
  return d.getUTCFullYear() === a && d.getUTCMonth() === m - 1 && d.getUTCDate() === j;
}

/** "2026-12-21" -> "21 décembre 2026" */
export function formaterDate(iso) {
  if (!estDateValide(iso)) return "Date inconnue";
  const [a, m, j] = iso.split("-").map(Number);
  return `${j} ${MOIS[m - 1]} ${a}`;
}

/** Texte de date d'un événement, avec la date de fin ou la récurrence. */
export function texteDate(ev) {
  if (ev.recurrence) return ev.recurrence;
  if (ev.dateFin && ev.dateFin !== ev.date) {
    return `Du ${formaterDate(ev.date)} au ${formaterDate(ev.dateFin)}`;
  }
  return formaterDate(ev.date);
}

/** Liste triée et sans doublon des catégories. */
export function categories(events) {
  return [...new Set(events.map((e) => e.categorie))].sort((a, b) => a.localeCompare(b, "fr"));
}

/** Filtre par catégorie ; "toutes" (ou vide) renvoie tout. */
export function filtrerParCategorie(events, categorie) {
  if (!categorie || categorie === "toutes") return [...events];
  return events.filter((e) => e.categorie === categorie);
}

/** Trie par date de début, "asc" (par défaut) ou "desc". Ne modifie pas la liste d'origine. */
export function trierParDate(events, ordre = "asc") {
  const signe = ordre === "desc" ? -1 : 1;
  return [...events].sort((a, b) => signe * a.date.localeCompare(b.date));
}

/** Un événement est à venir si sa date de fin (ou de début) est >= dateRef, ou s'il est récurrent. */
export function estAVenir(ev, dateRef) {
  if (ev.recurrence) return true;
  return (ev.dateFin || ev.date) >= dateRef;
}

export function evenementsAVenir(events, dateRef) {
  return events.filter((e) => estAVenir(e, dateRef));
}

export function evenementsPasses(events, dateRef) {
  return events.filter((e) => !estAVenir(e, dateRef));
}

/** Recherche insensible à la casse et aux accents dans le titre, le lieu et l'intervenant. */
export function rechercher(events, texte) {
  const normaliser = (s) =>
    (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const q = normaliser(texte).trim();
  if (!q) return [...events];
  return events.filter((e) =>
    [e.titre, e.lieu, e.intervenant, e.categorie].some((champ) => normaliser(champ).includes(q))
  );
}

/** Renvoie l'événement d'identifiant id (nombre ou chaîne), ou undefined. */
export function trouverParId(events, id) {
  return events.find((e) => e.id === Number(id));
}
