console.log('clubs.js loaded');

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".club-card");
    const modal = document.getElementById("playersModals");
    const modalBody = modal.querySelector(".modal-body");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            const clubId = card.getAttribute('data-club-id');
            // daten jetzt aus eigenen api holen
            fetch(`./api_joueurs_par_equipe.php?equipe_id=${clubId}`)
                .then(res => res.json())   // js wandelt json in js array um
                .then(joueurs => {
                    modalBody.innerHTML = "";  // loscht alten inhalt
                    if (joueurs.length === 0) {
                        modalBody.innerHTML = "<p>Aucun joueur trouvé.</p>";
                    } else {
                        joueurs.forEach(j => {
                            modalBody.innerHTML += `
                                <div class="mb-2 p-2 border rounded">
                                    <strong>${j.nom}</strong><br>
                                    Position: ${j.position} - No: ${j.No}<br>
                                    Taille: ${j.taille} m - Poids: ${j.poid} kg
                                </div>
                            `;
                        });
                    }
                    new bootstrap.Modal(modal).show();
                })
                .catch(err => console.error(err));
        });
    });
});


