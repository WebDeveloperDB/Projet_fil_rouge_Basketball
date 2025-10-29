<?php
// root zugangsdaten notwendig um neuen benutzer + datenbank anzulegen
$rootUser = 'root';
$rootPass = ''; 

$newUser  = 'Bajram';
$newPass  = '123456';
$dbName   = 'Basketball_database';

$equipesApi = 'https://filrouge.uha4point0.fr/V2/basketball/equipes';
$joueursApi = 'https://filrouge.uha4point0.fr/V2/basketball/joueurs';

try {

    // verbindung als root
    $pdoRoot = new PDO("mysql:host=localhost", $rootUser, $rootPass);   // new pdo stellt die verbindung her
    $pdoRoot->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); //mit dieser zeile springt der Code in den catch teil und man bekommt eine klare fehlermeldung

    // datenbank erstellen falls nicht vorhanden
    $pdoRoot->exec("CREATE DATABASE IF NOT EXISTS `$dbName` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");

    // neuen benutzer erstellen wenn noch nicht existiert
    //GRANT ALL PRIVILEGES rechte für diesen benutzer
    //FLUSH PRIVILEGES rechte sofort aktivieren
    $pdoRoot->exec("CREATE USER IF NOT EXISTS '$newUser'@'localhost' IDENTIFIED BY '$newPass'");
    $pdoRoot->exec("GRANT ALL PRIVILEGES ON `$dbName`.* TO '$newUser'@'localhost'");
    $pdoRoot->exec("FLUSH PRIVILEGES");

    echo "Utilisateurs et base de données prêts.\n";


    // verbindung als neuer benutzer
    $pdo = new PDO("mysql:host=localhost;dbname=$dbName;charset=utf8mb4", $newUser, $newPass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);  // fehler anzeigen 


    // tabellen erstellen
    $pdo->exec("DROP TABLE IF EXISTS joueur_ancien_club");
    $pdo->exec("DROP TABLE IF EXISTS anciens_clubs");
    $pdo->exec("DROP TABLE IF EXISTS joueurs");
    $pdo->exec("DROP TABLE IF EXISTS equipes");
    $pdo->exec("DROP TABLE IF EXISTS matchs");

    // tabellen erstellen
    $pdo->exec("
        CREATE TABLE equipes (
            id INT PRIMARY KEY,
            nom VARCHAR(100) NOT NULL,
            localisations VARCHAR(150),
            division VARCHAR(100),
            creation YEAR,
            logo VARCHAR(255)
        )
    ");

    $pdo->exec("
        CREATE TABLE joueurs (
            id INT PRIMARY KEY,
            nom VARCHAR(100) NOT NULL,
            position VARCHAR(10),
            No INT,
            taille FLOAT,
            poid INT,
            equipe_id INT,
            FOREIGN KEY (equipe_id) REFERENCES equipes(id)
        )
    ");

    $pdo->exec("
        CREATE TABLE anciens_clubs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nom VARCHAR(150) UNIQUE NOT NULL
        )
    ");

    // ON DELETE CASCADE wenn du man ein spieler löschst verschwinden automatisch seine verknüpfungen
    $pdo->exec("
        CREATE TABLE joueur_ancien_club (
            joueur_id INT NOT NULL,
            ancien_club_id INT NOT NULL,
            PRIMARY KEY (joueur_id, ancien_club_id),
            FOREIGN KEY (joueur_id) REFERENCES joueurs(id) ON DELETE CASCADE,
            FOREIGN KEY (ancien_club_id) REFERENCES anciens_clubs(id) ON DELETE CASCADE   
        )
    ");

    $pdo->exec("
        CREATE TABLE matchs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            equipe_home VARCHAR(100) NOT NULL,
            equipe_away VARCHAR(100) NOT NULL,
            score_home INT DEFAULT 0,
            score_away INT DEFAULT 0,
            date_match DATE NOT NULL
        )
    ");

    echo "Tableaux crée.\n";


    // file_get_contents(url) holt json datei von api.  json_decode(... true) wandelt in php array um
    $equipesData = json_decode(file_get_contents($equipesApi), true);
    $joueursData = json_decode(file_get_contents($joueursApi), true);

    // wenn eines von den beides fehler beim daten holen gibt, zeigt es einen fehler an
    if (!$equipesData || !$joueursData) {
        throw new Exception("Erreur lors du chargement des données de l'API");
    }

    echo "Données API chargées.\n";

    // equipes einfügen
    // mit prepare() werden api werte  nicht roh(brut) ins sql geklebt, deswegen in values erstmal nur placeholder schutz vor sql injection
    $stmtEquipe = $pdo->prepare("
        INSERT INTO equipes (id, nom, localisations, division, creation, logo)
        VALUES (:id, :nom, :loc, :div, :crea, :logo)  
    ");

    // prepare() gebaute vorlage und füllt die platzhalter mit konkreten werten. execute() bindet die werte sicher ein
    foreach ($equipesData as $e) {
        $stmtEquipe->execute([
            ':id' => $e['id'],
            ':nom' => $e['nom'],
            ':loc' => $e['localisations'],
            ':div' => $e['division'],
            ':crea' => $e['creation'],
            ':logo' => $e['logo'],
        ]);
    }
    echo "Équipes ajoutées.\n";

    // jouers + anciens_clubs
    $stmtJoueur = $pdo->prepare("
        INSERT INTO joueurs (id, nom, position, No, taille, poid, equipe_id)
        VALUES (:id, :nom, :pos, :no, :taille, :poid, :equipe)
    ");

    $stmtAncien = $pdo->prepare("INSERT IGNORE INTO anciens_clubs (nom) VALUES (:nom)"); // mit insert ignore das keine fehlermeldung kommt wenn der club schon existiert. mysql ignoriert doppelte einträge
    $stmtLink   = $pdo->prepare("
        INSERT INTO joueur_ancien_club (joueur_id, ancien_club_id)
        VALUES (:joueur_id, :ancien_club_id)
    ");

    // spieler durchlaufen
    foreach ($joueursData as $j) {
        // spieler in die tabelle joueurs eingefügen
        $stmtJoueur->execute([
            ':id' => $j['id'],
            ':nom' => $j['nom'],
            ':pos' => $j['position'],
            ':no' => $j['No'],
            ':taille' => $j['taille'],
            ':poid' => $j['poid'],
            ':equipe' => $j['equipe'],
        ]);

        //  prüfen ob dieser spieler überhaupt alte clubs hat, es darff nicht leer sein und muss eine tabelle sein, wenn das, zutrifft gehen wir in foreach
        // die logik des codes hier ist duplikate zu vermeiden 
        if (!empty($j['ancien_club']) && is_array($j['ancien_club'])) {
            // wir gehen club für club durch die in der liste des aktuellen spielers stehen
            foreach ($j['ancien_club'] as $clubName) {
                // wenn der club neu ist wird eingefügt, neue id auto increment. und wenn der club schon existiert kommt kein fehler wegen insert ignore es wird nur ignoriert
                $stmtAncien->execute([':nom' => $clubName]);

                // wenn ein neuer club eingefügt wurde liefert lastinsert seine neue id. und wenn der club schon existiert gibt lastinsertid 0 zuruck
                $clubId = $pdo->lastInsertId();

                // überprüft also war der club schon in der tabelle wenn ja er macht eine select, um die id dieses vorhandenen clubs aus der tabelle anciens_clubs zu holen
                if ($clubId == 0) {
                    // quote schützt den clubnamen vor sql injektion und setzt richtige quetes drum
                    //query führt ein einfaches select aus
                    //fetchColumn holt genau diese id die erste spalte der ersten zeile
                    $clubId = $pdo->query("SELECT id FROM anciens_clubs WHERE nom=" . $pdo->quote($clubName))->fetchColumn();
                }

                // hier wird die beziehung in joueur_ancien_club gespeichert. dafur brauchst man die korrekte id des clubs egal ob neue id oder schon da
                $stmtLink->execute([
                    ':joueur_id' => $j['id'],
                    ':ancien_club_id' => $clubId,
                ]);
            }
        }
    }

    echo "Joueurs + anciens_clubs ajoutés.\n";

    echo "Importation terminée avec succès!\n";


// wenn fehler auftreten stoppt das skript und zeigt fehlermeldung
} catch (PDOException $e) {
    die("Erreur de base de données: " . $e->getMessage());
} catch (Exception $e) {
    die("Erreur: " . $e->getMessage());
}

