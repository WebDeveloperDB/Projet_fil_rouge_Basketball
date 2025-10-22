<?php
// stellt die Verbindung zur datenbank her

$host = 'localhost';
$dbname = 'Basketball_database';
$user = 'Bajram';
$pass = '123456';

// verbindung zu mysql
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $user, $pass);
    //  pdo sagen dass es bei fehlern eine exception werfen soll
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die(json_encode(['error' => 'La connexion à la base de données a échoué : ' . $e->getMessage()]));
}

