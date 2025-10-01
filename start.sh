#shebang sagt dass bash verwendet wird
#!/bin/bash


# jede Zeile wird angezeigt, bevor sie ausgeführt wird.
set -x


git clone ssh://git@git.uha4point0.fr:22222/UHA40/fil-rouge-2024/4.0.1/bajram-dzaferi.git


# funktioniert egal von welchem Ordner aus ich ./start.sh aufrufe

dir_script_bash=$( cd "$(dirname "${BASH_SOURCE[0]}")" ; pwd -P )


# geht in das Verzeichnis wo das Skript liegt
cd $dir_script_bash


# wenn das git clone verzeichnis existiert (-d testet auf directory) dann gehe hinein
if [ -d "./bajram-dzaferi" ]; then

	cd bajram-dzaferi

	
# konfiguriert git nur lokal für dieses repo
	git config --local user.name "bajram.dzaferi"

	git config --local user.email "bajram.dzaferi@uha.fr"

	git checkout PRO401-4

	php -S localhost:8089 & # das &  prozess läuft im Hhntergrund skript geht weiter

	
	#& = fait run le truc dans le background, sinon le script s'arrête là

	# Öffnet automatisch den browser mit deiner seite
	xdg-open http://localhost:8089

	
	echo "Le site a eté deployer"

else

	echo "Error lors de deploiement"

fi
