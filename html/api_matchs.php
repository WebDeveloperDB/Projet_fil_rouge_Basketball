<?php

header('Content-Type: application/json');


include 'db.php';

// pruft die http methode mit fetch ob get, post, put, delete
$method = $_SERVER['REQUEST_METHOD'];

    try {
        switch ($method) {
            
        // alle matches holen und anzeigen neueste zuerst desc
      
        case 'GET':
            
            if (isset($_GET['id'])) {   // pruft ob in url id exestiert
                $id = (int)$_GET['id'];  // id in integer umwandeln

                $stmt = $pdo->prepare("SELECT * FROM matchs WHERE id = ?"); 
                $stmt->execute([$id]); // setzt den konkreten wert für ? platzhalte oben ein hier id

                $match = $stmt->fetch(PDO::FETCH_ASSOC); // holt die daten aus der datenbank und gibt sie als array zuruck
                echo json_encode($match ?: []); // wenn $match leer ist gib leeres array zurück statt null
                break;
            }

            // ansonsten normale pagination
            $page = isset($_GET['page']) ? (int)$_GET['page'] : 1; // pruft ob in url page exestiert, wenn ja wird er in integer umgewandelt, wenn nein wird 1 gesetzt also erste seite
            $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 5; // pruft ob in url limit exestiert , wenn ja wird diese zahl genommen, wenn nein wird 5 genommen
            $offset = ($page - 1) * $limit; // berechnet wie viele zeilen man überspringen muss bevor die datenbank mit dem anzeigen beginnt

            $countStmt = $pdo->query("SELECT COUNT(*) FROM matchs"); // zaehlt wie viele matches in der datenbank sind 
            $totalMatchs = (int)$countStmt->fetchColumn(); 
            $totalPages = ceil($totalMatchs / $limit); // totale match durch limit also 5 teilen und man nekommt die anzahl des wie viele seite es sind. ceil rundet nach oben

            $stmt = $pdo->prepare("SELECT * FROM matchs ORDER BY date_match DESC LIMIT :limit OFFSET :offset"); // holt die daten aus der datenbank und gibt sie als array zuruck, neueste zeurst
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT); // bindValue() setzt den konkreten wert fuer ? platzhalte von erste zeile ein. PDO::PARAM_INT sagt es handelt sich um ein integer
            $stmt->bindValue(':offset', $offset, PDO::PARAM_INT); 
            $stmt->execute();
            $matchs = $stmt->fetchAll(PDO::FETCH_ASSOC); //  holt alle Z=zeilen aus dem ergebnisset und gibt sie als array zuruck

            echo json_encode([
                'matchs' => $matchs,
                'totalPages' => $totalPages
            ]);
        break;




        
        // neues match hinzufügen
        
        case 'POST':
            // eingehende json daten lesen und in array umwandeln
            $data = json_decode(file_get_contents("php://input"), true);

            // vorbereiten ? = placeholder schutz
            $stmt = $pdo->prepare("
                INSERT INTO matchs (equipe_home, equipe_away, score_home, score_away, date_match)
                VALUES (?, ?, ?, ?, ?)
            ");
            $stmt->execute([
                $data['equipe_home'],
                $data['equipe_away'],
                (int)$data['score_home'],
                (int)$data['score_away'],
                $data['date_match']
            ]);
            echo json_encode(['message' => 'Match ajouté avec succès']);
            break;

     
        // match bearbeiten
        
        case 'PUT':
            $data = json_decode(file_get_contents("php://input"), true);

            //  das ? ist die id die man bearbeiten will
            $stmt = $pdo->prepare("
                UPDATE matchs
                SET equipe_home=?, equipe_away=?, score_home=?, score_away=?, date_match=? 
                WHERE id=?
            ");
            $stmt->execute([
                $data['equipe_home'],
                $data['equipe_away'],
                (int)$data['score_home'],
                (int)$data['score_away'],
                $data['date_match'],
                (int)$data['id']
            ]);
            echo json_encode(['message' => 'Match mis à jour']);
            break;

       
        // match loschen
        
        case 'DELETE':
            $data = json_decode(file_get_contents("php://input"), true);
            $id = (int)$data['id']; // id in integer umwandeln
            $stmt = $pdo->prepare("DELETE FROM matchs WHERE id = ?");
            $stmt->execute([$id]);
            echo json_encode(['message' => 'Match supprimé']);
            break;

        
        default:
            echo json_encode(['error' => 'Méthode non supportée']);
    }
} catch (Exception $e) {
    echo json_encode(['error' => $e->getMessage()]);
}

