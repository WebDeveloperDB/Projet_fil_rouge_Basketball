<?php

//diese api zeigt alle alten clubs eines spielers
// es werden 3 tabellen verbunden mit join joueur_ancien_club anciens_clubs joueurs

header('Content-Type: application/json');
include 'db.php';

// pruft ob in der url jouer_id angegeben ist
if (!isset($_GET['joueur_id'])) {
    echo json_encode(['error' => 'joueur_id manquent']);
    exit;
}

$joueur_id = (int)$_GET['joueur_id'];  // holt die id aus der url und wandelt es in zahl um

// gibt namen jedes alten clubs bei dem in der zwischentabelle (joueur_ancien_club) der spieler mit dieser id (joueur_id) vorkommt
// das ? ist fur sicherheit, es ist ein platzhalter wo spater echter wert kommt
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

// in json verwandeln das js lesen kann
echo json_encode($clubs);
