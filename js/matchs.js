
const container = document.getElementById("matchs-container");
const form = document.getElementById("match-form");

let pageActuelle = 1; // auf welche seite man sich befindet, am anfang 1
const limit = 5; // anzahl der matches pro seite
let totalPages = 1; // wie viel seiten es insgesamt gibt, wird später von der api gesetzt


function afficherMatchs() {
  
  fetch(`../html/api_matchs.php?page=${pageActuelle}&limit=${limit}`) // page=${pageActuelle} sagt der api welche seite geladen werden soll. limit=${limit} sagt wie viele matches pro seite gezeigt werden sollen
    .then(res => res.json())  // wandelt json in js array/objekt um
    .then(data => {  // then wird erst ausgerufen wenn die daten da sind. data ist jetzt das objekt das die api geschickt hat
    
      const matchs = data.matchs; // aus api_matchs.php datei alle matchs der aktuellen seite
      totalPages = data.totalPages; // aus api_matchs.php datei merkt sich wie viele seiten es insgesamt gibt

      container.innerHTML = ""; // container leeren damit nichts doppelt angezeigt wird

      if (matchs.length === 0) {
        container.innerHTML = `<p class="text-center text-muted">Aucun match trouvé.</p>`;
        return;
      }

      // alle matches anzeigen
      matchs.forEach(m => {
        container.innerHTML += `
          <div class="col-12 mb-3">
            <div class="card shadow-sm bg-light">
              <div class="card-body text-center ">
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
      // ageActuelle === 1 ? 'disabled' bedeutet wenn man auf page 1 ist dann button deaktivieren. und pageActuelle === totalPages deaktiviert button wenn man auf letze seite ist die existiert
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
  if (pageActuelle > 1) { // nur wenn wir nicht auf seite 1 sind kann man eine seite zuruck
    pageActuelle--; k
    afficherMatchs(); 
  }
}

function pageSuivante() {
  if (pageActuelle < totalPages) { // nur wenn es noch weitere seiten gibt eine seite weiter
    pageActuelle++; 
    afficherMatchs(); 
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
  fetch(`../html/api_matchs.php?id=${id}`)
    .then(res => res.json())
    .then(m => {
      if (!m || !m.id) return;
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