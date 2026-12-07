import {
  aujourdhui, categories, filtrerParCategorie, trierParDate,
  evenementsAVenir, evenementsPasses, rechercher, texteDate, estAVenir,
} from "./utils.js";

const $liste = document.getElementById("liste");
const $compteur = document.getElementById("compteur");
const $recherche = document.getElementById("recherche");
const $categorie = document.getElementById("categorie");
const $periode = document.getElementById("periode");

let tous = [];
const today = aujourdhui();

function echapper(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function carte(ev) {
  const badge = estAVenir(ev, today)
    ? '<span class="badge avenir">À venir</span>'
    : '<span class="badge passe">Passé</span>';
  const exemple = ev.fictif ? '<span class="badge exemple">Exemple</span>' : "";
  return `
    <a class="carte" href="event.html?id=${ev.id}">
      <img src="${echapper(ev.image)}" alt="Affiche : ${echapper(ev.titre)}" loading="lazy">
      <div class="carte-corps">
        <div class="carte-tags"><span class="tag">${echapper(ev.categorie)}</span>${badge}${exemple}</div>
        <h2>${echapper(ev.titre)}</h2>
        <p class="meta">📅 ${echapper(texteDate(ev))}</p>
        <p class="meta">📍 ${echapper(ev.lieu)}</p>
      </div>
    </a>`;
}

function afficher() {
  let res = filtrerParCategorie(tous, $categorie.value);
  res = rechercher(res, $recherche.value);

  if ($periode.value === "avenir") res = trierParDate(evenementsAVenir(res, today), "asc");
  else if ($periode.value === "passes") res = trierParDate(evenementsPasses(res, today), "desc");
  else res = trierParDate(res, "desc");

  $compteur.textContent = `${res.length} événement(s)`;
  $liste.innerHTML = res.length
    ? res.map(carte).join("")
    : '<p class="vide">Aucun événement ne correspond à ces critères.</p>';
}

async function init() {
  try {
    const rep = await fetch("data/events.json");
    if (!rep.ok) throw new Error(`HTTP ${rep.status}`);
    tous = await rep.json();
  } catch (e) {
    $liste.innerHTML = '<p class="vide">Impossible de charger les événements.</p>';
    console.error(e);
    return;
  }
  for (const c of categories(tous)) {
    $categorie.insertAdjacentHTML("beforeend", `<option value="${echapper(c)}">${echapper(c)}</option>`);
  }
  [$recherche, $categorie, $periode].forEach((el) => el.addEventListener("input", afficher));
  afficher();
}

init();
