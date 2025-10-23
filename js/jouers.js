console.log('jouers.js loaded');
document.addEventListener("DOMContentLoaded", () => {
    const playerCards = document.querySelectorAll(".player-card");
    const modal = document.getElementById("clubsModal");
    const modalBody = modal.querySelector(".modal-body");

    // wenn keine spieler gefunden werden
    if (playerCards.length === 0) {
        console.warn("Aucune carte joueur trouvée dans la page.");
        return;
    }

    playerCards.forEach(card => {
        card.addEventListener("click", () => {
            const clubId = card.getAttribute('data-player-id');
            console.log("Joueur cliqué :", joueurId);

            fetch(`./api_anciens_clubs_par_joueur.php?joueur_id=${joueurId}`)
                .then(res => res.json())
                .then(clubs => {
                    modalBody.innerHTML = "";

                    if (!Array.isArray(clubs) || clubs.length === 0) {
                        modalBody.innerHTML = "<p>Aucun ancien club trouvé.</p>";
                    } else {
                        modalBody.innerHTML = `
                            <ul>
                                ${clubs.map(c => `<li>${c}</li>`).join("")}
                            </ul>
                        `;
                    }

                    // modal öffnen
                    const modalInstance = new bootstrap.Modal(modal);
                    modalInstance.show();
                })
                .catch(err => {
                    console.error("Erreur API :", err);
                    modalBody.innerHTML = "<p>Erreur lors du chargement.</p>";
                    new bootstrap.Modal(modal).show();
                });
        });
    });
});



