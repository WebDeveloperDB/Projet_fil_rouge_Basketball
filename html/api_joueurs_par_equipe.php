<?php
header('Content-Type: application/json');
include 'db.php';

if (!isset($_GET['equipe_id'])) {  // pruft ob in der url equipe_id angegeben ist, wenn nicht gibt json fehler zurück und beendet das skript sofort
    echo json_encode(['error' => 'equipe_id manquent']);
    exit;
}

$equipe_id = (int)$_GET['equipe_id']; // mit get holt ich die id aus der url und wandeles in zahl um

// zeigt alle spieler deren equipe_id mit $equipe_id uebereinstimmt
// prepare und execute für variable sql befehle mit werten von außen. verhindert sql injection
$stmt = $pdo->prepare("SELECT * FROM joueurs WHERE equipe_id = ?"); // das ? ist fur sicherheit, es ist ein platzhalter wo spater echter wert kommt
$stmt->execute([$equipe_id]); // hier kommt equipe_id von der url
$joueurs = $stmt->fetchAll(PDO::FETCH_ASSOC); // holt alle spieler als array

echo json_encode($joueurs);
