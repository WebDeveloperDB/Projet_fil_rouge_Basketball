console.log('clubs.js loaded');

// domcontentloaded wartet bis html komplett geladen hat bevor es js ereignisse ladt
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.club-card');
  const modalBody = document.getElementById('modal-body-content'); // hier werden die spieler angezeigt
  const modalElement = document.getElementById('playersModals');  // modal objekt erzeugen
  const modal = new bootstrap.Modal(modalElement); // modal objekt erzeugt um es zu öffnen und schließen

  cards.forEach(card => {  // fur jede karte registriert man einen eigenen klick handler
    card.addEventListener('click', async () => {
      const clubId = card.getAttribute('data-club-id'); // diese id aus api seite nutzt man um später spieler zu filtern

      const res = await fetch('https://filrouge.uha4point0.fr/V2/basketball/joueurs');
      const joueurs = await res.json(); // umwandlung von json in js objekte
      const joueursDuClub = joueurs.filter(j => String(j.equipe) === clubId);  // filter ist eine art foreach mit bedingung und rückgabe
      // behaelt nur die spieler deren equipe der geklickten club id entspricht

      let html = `<h4>Joueurs du club ${clubId}</h4>`;

      if (joueursDuClub.length === 0) { // anzahl der gefilterten spieler 
        html += `<p>Aucun joueur trouvé.</p>`;
      } else {
        joueursDuClub.forEach(j => {
          html += `
            <div class="card bg-secondary mb-3">
              <div class="card-body">
                <h5 class="card-title">${j.nom}</h5>
                <p><strong>Position :</strong> ${j.position}</p>
                <p><strong>N° :</strong> ${j.No}</p>
                <p><strong>Taille :</strong> ${j.taille} m</p>
                <p><strong>Poids :</strong> ${j.poid} kg</p>
                <p><strong>Équipe :</strong> ${j.equipe}</p>
                <p><strong>Anciens clubs :</strong> ${
                  Array.isArray(j.ancien_club) ? j.ancien_club.join(', ') : j.ancien_club   // pruft ob es ein array ist, falls die api hier ein array liefert mach eine komma liste daraus sonst gib den einzelnen wert aus
                }</p>
              </div>
            </div>
          `;
        });
      }

      modalBody.innerHTML = html;
      modal.show(); // modal öffnen
    });
  });
});


