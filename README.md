# 🏀 Projet Fil Rouge – Basket Haut-Alsace

##  Description du projet

Ce projet est un site web de gestion d’un club de basket-ball développé dans le cadre du Fil Rouge (UHA).  
Il permet d’afficher les **équipes**, les **joueurs** et le **calendrier des matchs**.  
Les données sont chargées depuis la base de données MySQL via des fichiers **PHP d’API**.  
Chaque page JavaScript communique avec ces API grâce à la méthode **fetch()**.

---

##  Technologies utilisées

- **Frontend :** HTML, CSS, Bootstrap, JavaScript (Fetch API)  
- **Backend :** PHP 8, MySQL  
- **Outils :** XAMPP / Apache / phpMyAdmin  

---

##  Installation locale

1. **Cloner le projet Git**
   ```bash
   git clone ssh://git@git.uha4point0.fr:22222/UHA40/fil-rouge-2024/4.0.1/bajram-dzaferi.git

   Copier le projet dans le dossier XAMPP C:\xampp\htdocs\

   Démarrer Apache et MySQL dans le panneau de contrôle XAMPP.

   Créer la base de données automatiquement

   Ouvrir dans le navigateur : http://localhost/Projet_fil_rouge_Basketball/html/mysql.php

   Accéder au site : http://localhost/Projet_fil_rouge_Basketball/index.php
   
---

### Étapes générales

1. Modifier les accès DB dans `db.php` :
   ```php
   $host = 'SERVEUR_IP';
   $dbname = 'Basketball_database';
   $user = 'Bajram';
   $pass = '123456';

2. Depuis la page d’accueil, il est possible de réinitialiser la base à tout moment :  <a href="./html/mysql.php" class="nav-link text-white">Base de données réinitialiser</a>


### Déploiement automatique (Script Bash)

    Le fichier start.sh permet de déployer automatiquement le site localement.

    Commandes : scp /home/uha/Documents/PHP/Projet_fil_rouge_Basketball/start.sh uha40@10.6.251.26:~/Documents
                sh start.sh

