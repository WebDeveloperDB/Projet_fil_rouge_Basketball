<?php

// sagt browser das es sich um json handelt
header('Content-Type: application/json');
// aus db.php zugriff auf verbindung haben
include 'db.php';

//aus tabelle equipes in mysql holen
$stmt = $pdo->query("SELECT * FROM equipes");
// holt alle zeilen das ergebniss aus variable stmt und wandelt es in array
$equipes = $stmt->fetchAll(PDO::FETCH_ASSOC);
// in json verwandeln das js lesen kann
echo json_encode($equipes);
