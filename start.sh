# hier legen wir die wichtigsten Pfade fest
GIT_REPO=ssh://git@git.uha4point0.fr:22222/UHA40/fil-rouge-2024/4.0.1/bajram-dzaferi.git 
SSH_KEY="/home/uha40/.ssh/id_rsa"  # privater ssh schlüssel fur authentifizierung um sich bei gitlab anzumelden
TEMP_PATH="/tmp/bajram-dzaferi" # temporärer ordner in den zuerst geklont wird, wird dann später verschoben
XAMPP_PATH="/opt/lampp"  # pfad wo xampp auf den schul server instaliert ist
DEPLOY_PATH="$XAMPP_PATH/htdocs/Projet_fil_rouge_Basketball"  # hier liegt dann das projekt auf server von der schule
BRANCH="PRO401-11"



# prüft ob der xammp ordner existiert 
# if [ ! -d "$XAMPP_PATH" ]; then
 # echo "XAMPP introuvable à $XAMPP_PATH"
 # exit 1
#else
 # echo "XAMPP trouvé: $XAMPP_PATH"
#fi

# prüft ob git auf dem pc installiert ist. Wenn nicht gibt es einen hinweis und das script stoppt 
#if ! command -v git >/dev/null 2>&1; then
 # echo "Git non installé. Installe-le avec : sudo apt install git"
 # exit 1
#else
 # echo "Git trouvé."
#fi


# wenn der projektordner bereits existiert und ein git repository enthält, fragt das script ob eine aktualisierung mit git pull gemacht werden soll
# bei y ruft git pull auf und aktualisiert das projekt, bei n script wird ohne anderung beendet
if [ -d "$DEPLOY_PATH" ]; then  # -d uberpruft ob das verzeichnis existiert, $DEPLOY_PATH/.git ist der pfad zu dem versteckten .git ordner im projekt
  echo "Le projet existe déjà dans $DEPLOY_PATH."
  read -r -p "Souhaitez-vous le mettre à jour avec git pull ? (y/n) " reply
  if [ "$reply" = "y" ]; then
    cd "$DEPLOY_PATH" || exit 1   # wechselt ins projektverzeichnis bei fehler exit
    echo "Mise à jour du dépôt..."
    if ! GIT_SSH_COMMAND="ssh -i $SSH_KEY -o IdentitiesOnly=yes" git pull; then     # mit  diesem ssh schlüssel bei gitlab einloggen und pull ausführen
      echo "Échec de la mise à jour avec git pull."
      exit 1
    else
    git fetch
      git checkout "$BRANCH"
      echo "Mise à jour réussie."
      exit 0
    fi
    cd - >/dev/null # danach ohne ausgabe an den vorherigen ort zuruck
  else
    echo "Aucune action effectuée."
    exit 0
  fi
fi


# wenn das projekt noch nicht existiert wird es neu aus dem gitlab repository geklont so wird beim ersten start das komplette projekt heruntergeladen
if ! GIT_SSH_COMMAND="ssh -i $SSH_KEY -o IdentitiesOnly=yes" git clone -b $BRANCH "$GIT_REPO" "$TEMP_PATH"; then
  echo "Échec du clonage depuis $GIT_REPO"
  exit 1
else
  echo "Clonage réussi."
fi


#  Déplacer dans htdocs
# if ! sudo mkdir -p "$(dirname "$DEPLOY_PATH")"; then
 # echo "Impossible de créer le dossier parent."
 # exit 1
#fi cd Documents sh start.sh


#verschiebung vom temporaren verzeichnis in den zielordner opt/lampp/htdocs
if ! sudo mv "$TEMP_PATH" "$DEPLOY_PATH"; then
 echo "Échec du déplacement vers $DEPLOY_PATH"
  exit 1
else
  echo "Copie réussie."
fi


# startet xammp server
if ! sudo "$XAMPP_PATH/lampp" start; then
  echo "Le serveur XAMPP n'a pas démarré."
  exit 1
else
  echo "Serveur démarré."
  echo "Accède à ton site ici : http://localhost/Projet_fil_rouge_Basketball/index.php"
fi



