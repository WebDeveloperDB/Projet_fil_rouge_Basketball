<?php

//diese api zeigt alle alten clubs eines spielers.
// es werden 3 tabellen verbunden mit join joueur_ancien_club anciens_clubs joueurs
header('Content-Type: application/json');
include 'db.php';

// prufen ob die spieler-id ubergeben wurde
if (!isset($_GET['joueur_id'])) {
    echo json_encode(['error' => 'joueur_id manquent']);
    exit;
}

$joueur_id = (int)$_GET['joueur_id'];

// anciens clubs für einen bestimmten spieler holen manytomany
$sql = "
SELECT ac.nom 
FROM anciens_clubs ac
JOIN joueur_ancien_club jac ON ac.id = jac.ancien_club_id
WHERE jac.joueur_id = ?
";

// anfrage vorbereiten
$stmt = $pdo->prepare($sql);
// die abfrage mit dem wert in variable $joueurid ausfuhren
$stmt->execute([$joueur_id]);
// nur die spalte nom holen
$clubs = $stmt->fetchAll(PDO::FETCH_COLUMN);

// ausgabe als json
echo json_encode($clubs);
