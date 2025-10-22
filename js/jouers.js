console.log('jouers.js loaded');


document.addEventListener('DOMContentLoaded', () => {
  // 1) Selektoren
  const cards = document.querySelectorAll('.player-card');
  const modalBody = document.getElementById('clubs-modal-body');
  const modalElement = document.getElementById('clubsModal');
  const modal = new bootstrap.Modal(modalElement);

  // 2) Klick-Handler für JEDE Spielerkarte
  cards.forEach(card => {
    card.addEventListener('click', async () => {
      
      // a) ID der angeklickten Karte
      const playerId = card.getAttribute('data-player-id');

      // b) Alle Spieler laden
      const res = await fetch('https://filrouge.uha4point0.fr/V2/basketball/equipes');
      const joueurs = await res.json();

      // c) Diesen einen Spieler herausfiltern (gleiches Muster wie clubs.js)
      const selection = joueurs.filter(j => String(j.id) === String(playerId));

      // d) HTML aufbauen (IDENTISCHER Stil wie in clubs.js)
      let html = `<h4>Clubs du joueur ${playerId}</h4>`;

      if (selection.length === 0) {
        html += `<p>CLub introuvable.</p>`;
      } else {
        selection.forEach(j => {
          html += `
            <div class="card bg-secondary mb-3">
              <div class="card-body">
                <h5 class="card-title">${club.nom}</h5>
                <p><strong>Division :</strong> ${club.division}</p>
                <p><strong>Localisation :</strong> ${club.localisations}</p>
                <p><strong>Création :</strong> ${club.creation}</p>
                <img src="${club.logo}" alt="logo ${club.nom}" style="max-width:150px;">
              </div>
            </div>
          `;
        });
      }

      // e) Inhalt einsetzen & Modal öffnen
      modalBody.innerHTML = html;
      modal.show();
    });
  });
});



