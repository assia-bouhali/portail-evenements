import { trouverParId, texteDate, estAVenir, aujourdhui } from "./utils.js";

const $detail = document.getElementById("detail");

function echapper(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function ligne(label, valeur) {
  return valeur ? `<p><strong>${label} :</strong> ${echapper(valeur)}</p>` : "";
}

async function init() {
  const id = new URLSearchParams(location.search).get("id");
  let events = [];
  try {
    const rep = await fetch("data/events.json");
    events = await rep.json();
  } catch (e) {
    console.error(e);
  }
  const ev = trouverParId(events, id);

  if (!ev) {
    $detail.innerHTML = '<p class="vide">Événement introuvable. <a href="index.html">Retour à la liste</a></p>';
    return;
  }

  document.title = `${ev.titre} · Portail des événements`;
  const statut = estAVenir(ev, aujourdhui()) ? "À venir" : "Passé";

  $detail.innerHTML = `
    <img src="${echapper(ev.image)}" alt="Affiche : ${echapper(ev.titre)}">
    <div class="detail-infos">
      <div class="carte-tags">
        <span class="tag">${echapper(ev.categorie)}</span>
        <span class="badge ${statut === "À venir" ? "avenir" : "passe"}">${statut}</span>
        ${ev.fictif ? '<span class="badge exemple">Exemple</span>' : ""}
      </div>
      ${ev.fictif ? '<p class="avertissement">Événement d'exemple pour la démonstration du projet : la date ou les informations sont fictives.</p>' : ""}
      <h2>${echapper(ev.titre)}</h2>
      ${ligne("Date", texteDate(ev))}
      ${ligne("Heure", ev.heure)}
      ${ligne("Lieu", ev.lieu)}
      ${ligne("Intervenant(s)", ev.intervenant)}
      ${ligne("Organisateur", ev.organisateur)}
      <p class="description">${echapper(ev.description)}</p>
    </div>`;
}

init();
