<?php
header('Content-Type: application/json');
include 'db.php';

if (!isset($_GET['equipe_id'])) {
    echo json_encode(['error' => 'equipe_id manquent']);
    exit;
}

$equipe_id = (int)$_GET['equipe_id']; // wert aus der url

// spieler nach mannschaft filtern
$stmt = $pdo->prepare("SELECT * FROM joueurs WHERE equipe_id = ?");
$stmt->execute([$equipe_id]);
$joueurs = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($joueurs);
