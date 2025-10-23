<?php
header('Content-Type: application/json');
include 'db.php';

// alle spieler aus der tabelle joueurs holen
$stmt = $pdo->query("SELECT * FROM joueurs");  // query für feste sql befehle ohne benutzereingabe
$joueurs = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($joueurs);
