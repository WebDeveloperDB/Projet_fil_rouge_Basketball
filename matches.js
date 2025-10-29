
const container = document.getElementById("matchs-container");
const form = document.getElementById("match-form");

let pageActuelle = 1; // aktuelle seite, am anfang 1
const limit = 5; // anzahl der matches pro seite
let totalPages = 1; // wird später von der api gesetzt


function afficherMatchs() {
  // fetch holt daten von der api und schickt die aktuelle seite und limit mit in der url
  fetch(`../html/api_matchs.php?page=${pageActuelle}&limit=${limit}`) // holt nur die matches für eine bestimmte seite
    .then(res => res.json())  // wandelt json in js array/objekt um
    .then(data => {  // then wird erst ausgerufen wenn die daten da sind
      // unsere api schickt jetzt ein objekt zurück: { matchs: [...], totalPages: x }
      const matchs = data.matchs; // alle matchs der aktuellen seite
      totalPages = data.totalPages; // wie viele seiten es insgesamt gibt

      container.innerHTML = ""; // container leeren, damit nichts doppelt angezeigt wird

      if (matchs.length === 0) {
        container.innerHTML = `<p class="text-center text-muted">Aucun match trouvé.</p>`;
        return;
      }

      // alle matches anzeigen (karten)
      matchs.forEach(m => {
        container.innerHTML += `
          <div class="col-12 mb-3">  <!-- größere karten über ganze breite -->
            <div class="card shadow-sm">
              <div class="card-body text-center">
                <h5 class="card-title">${m.equipe_home} vs ${m.equipe_away}</h5>
                <p class="card-text text-white">
                  Score: ${m.score_home} - ${m.score_away}<br>
                  <small>${m.date_match}</small>
                </p>
                <button class="btn btn-warning btn-sm me-2" onclick="modifierMatch(${m.id})">Modifier</button>
                <button class="btn btn-danger btn-sm" onclick="supprimerMatch(${m.id})">Supprimer</button>
              </div>
            </div>
          </div>
        `;
      });

      // pagination anzeigen unterhalb der karten
      container.innerHTML += `
        <div class="text-center mt-4">
          <button class="btn btn-outline-primary me-2" onclick="pagePrecedente()" ${pageActuelle === 1 ? 'disabled' : ''}>⬅ Précédent</button>
          <span class="text-white">Page ${pageActuelle} / ${totalPages}</span>
          <button class="btn btn-outline-primary ms-2" onclick="pageSuivante()" ${pageActuelle === totalPages ? 'disabled' : ''}>Suivant ➡</button>
        </div>
      `;
    })
    .catch(err => console.error("Erreur chargement matchs:", err));
}


function pagePrecedente() {
  if (pageActuelle > 1) { // nur wenn wir nicht auf seite 1 sind
    pageActuelle--; // eine seite zurück
    afficherMatchs(); // neu laden
  }
}

function pageSuivante() {
  if (pageActuelle < totalPages) { // nur wenn es noch weitere seiten gibt
    pageActuelle++; // eine seite weiter
    afficherMatchs(); // neu laden
  }
}


// match hinzufuegen oder aendern

form.addEventListener("submit", e => {
  e.preventDefault();  // nicht neu laden

  // alle daten aus formular
  const match = {
    id: document.getElementById("match-id").value,  // wenn neues match hinzufugen bleibt id leer und wenn match bearbeiten dann id ist die id des angeklickten matches
    equipe_home: document.getElementById("equipe_home").value,
    equipe_away: document.getElementById("equipe_away").value,
    score_home: document.getElementById("score_home").value || 0, // wenn leeres feld eingegeben wird wird 0 eingefuegt, verhindert leere werte in die datenbank zu schicken
    score_away: document.getElementById("score_away").value || 0,
    date_match: document.getElementById("date_match").value
  };

  const method = match.id ? "PUT" : "POST";  // wenn id exestiert put bearbeitet es und wenn nicht dann post neues match erstellen

  fetch("../html/api_matchs.php", {
    method,
    headers: { "Content-Type": "application/json" },  // sagen das ich json schicke
    body: JSON.stringify(match)  // json daten an php schicken. enthält das objekt match aber in textform stringify
  })
    .then(res => res.json())   // antwort in array umwandeln
    .then(() => {
      form.reset();  // formular leeren
      afficherMatchs();  
    })
    .catch(err => console.error("Erreur ajout:", err));
});

// match zum bearbeiten
function modifierMatch(id) { //id ist die id des angeklickten matches
  fetch("../html/api_matchs.php")
    .then(res => res.json())
    .then(matchs => {
      const m = matchs.find(x => x.id == id);   // .find sucht im array das erste element dessen id gleich der geklickten id ist
      if (!m) return;
      // alle formularfelder werden mit den bereits gegebenen werten dieses matches erscheinen um sie andern zu koennen
      document.getElementById("match-id").value = m.id;
      document.getElementById("equipe_home").value = m.equipe_home;
      document.getElementById("equipe_away").value = m.equipe_away;
      document.getElementById("score_home").value = m.score_home;
      document.getElementById("score_away").value = m.score_away;
      document.getElementById("date_match").value = m.date_match;
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });  // scrollt nach unten um den formular zu sehen
    });
}


function supprimerMatch(id) {
  if (!confirm("Supprimer ce match ?")) return; // offnet fenster um zu bestatigen

  fetch("../html/api_matchs.php", {
  method: "DELETE",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ id })
})
    .then(res => res.json())
    .then(() => afficherMatchs())
    .catch(err => console.error("Erreur suppression:", err));
}

// Beim Laden der Seite → Matches anzeigen
afficherMatchs();
