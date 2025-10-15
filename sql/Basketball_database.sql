-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost
-- Généré le : mar. 14 oct. 2025 à 11:13
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `Basketball_database`
--

-- --------------------------------------------------------

--
-- Structure de la table `anciens_clubs`
--

CREATE TABLE `anciens_clubs` (
  `id` int(11) NOT NULL,
  `nom` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `anciens_clubs`
--

INSERT INTO `anciens_clubs` (`id`, `nom`) VALUES
(7, '76ers de Philadelphie'),
(8, 'Bucks de Milwaukee'),
(23, 'Bulls de Chicago'),
(26, 'Bulls de Windy City'),
(32, 'Cangrejeros de Santurce'),
(13, 'Celtics de Boston'),
(24, 'Celtics du Maine'),
(30, 'Clippers Agua Caliente'),
(12, 'Hawks d\'Atlanta'),
(1, 'Hornets de Charlotte'),
(31, 'Indios de Mayagüez'),
(27, 'Jiangsu Dragons'),
(36, 'Kings de Sacramento'),
(16, 'Knicks de New York'),
(15, 'Knicks de Westchester'),
(4, 'Le Mans'),
(17, 'Lietuvos rytas'),
(3, 'Magic d\'Orlando'),
(33, 'Mavericks de Dallas'),
(6, 'Nancy'),
(18, 'Oldenburg'),
(14, 'Red Claws du Maine'),
(22, 'Spurs d\'Austin'),
(10, 'Stampede de l\'Idaho'),
(2, 'Swarm de Greensboro'),
(28, 'Timberwolves du Minnesota'),
(5, 'Trail Blazers de Portland'),
(34, 'Warriors de Golden State');

-- --------------------------------------------------------

--
-- Structure de la table `equipes`
--

CREATE TABLE `equipes` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `localisations` varchar(150) DEFAULT NULL,
  `division` varchar(100) DEFAULT NULL,
  `creation` year(4) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `equipes`
--

INSERT INTO `equipes` (`id`, `nom`, `localisations`, `division`, `creation`, `logo`) VALUES
(1, 'Charlotte Hornets', 'Charlotte, North Carolina', 'Southeast', '1988', 'https://upload.wikimedia.org/wikipedia/en/c/c4/Charlotte_Hornets_%282014%29.svg'),
(2, 'Boston Celtics', 'Boston, Massachusetts', 'Atlantic', '1946', 'https://upload.wikimedia.org/wikipedia/en/8/8f/Boston_Celtics.svg'),
(3, 'Chicago Bulls', 'Chicago, Illinois', 'Central', '1966', 'https://upload.wikimedia.org/wikipedia/en/thumb/6/67/Chicago_Bulls_logo.svg/239px-Chicago_Bulls_logo.svg.png'),
(4, 'Miami Heat', 'Miami, Florida', 'Southeast', '1988', 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fb/Miami_Heat_logo.svg/200px-Miami_Heat_logo.svg.png'),
(5, 'New Orleans Pelicans', 'New Orleans, Louisiana', 'Southeast', '2002', 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0d/New_Orleans_Pelicans_logo.svg/246px-New_Orleans_Pelicans_logo.svg.png'),
(6, 'Dallas Mavericks', 'Dallas, Texas', 'Southwest', '1980', 'https://upload.wikimedia.org/wikipedia/en/thumb/9/97/Dallas_Mavericks_logo.svg/248px-Dallas_Mavericks_logo.svg.png');

-- --------------------------------------------------------

--
-- Structure de la table `joueurs`
--

CREATE TABLE `joueurs` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `position` varchar(10) DEFAULT NULL,
  `No` int(11) DEFAULT NULL,
  `taille` float DEFAULT NULL,
  `poid` int(11) DEFAULT NULL,
  `equipe_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `joueurs`
--

INSERT INTO `joueurs` (`id`, `nom`, `position`, `No`, `taille`, `poid`, `equipe_id`) VALUES
(1, 'Bacon, Dwayne', 'F', 7, 2.01, 100, 1),
(2, 'Carter-Williams, Michael', 'G', 10, 1.98, 86, 1),
(3, 'Batum, Nicolas', 'G/F', 5, 2.03, 91, 1),
(4, 'Graham, Treveon', 'G/F', 21, 1.96, 99, 1),
(5, 'Allen, Kadeem', 'G', 45, 1.91, 91, 2),
(6, 'Baynes, Aron', 'C', 46, 2.08, 118, 2),
(7, 'Bird, Jabari', 'G', 26, 1.98, 90, 2),
(8, 'Brown, Jaylen', 'G/F', 7, 2.01, 102, 2),
(9, 'Arcidiacono, Ryan', 'G', 15, 1.91, 88, 3),
(10, 'Blakeney, Antonio', 'G', 9, 1.93, 89, 3),
(11, 'Dunn, Kris', 'G', 32, 1.93, 96, 3),
(12, 'Barnes, Harrison', 'F', 40, 2.03, 102, 6),
(13, 'Barea, J. J.', 'G', 5, 1.83, 84, 6);

-- --------------------------------------------------------

--
-- Structure de la table `joueur_ancien_club`
--

CREATE TABLE `joueur_ancien_club` (
  `joueur_id` int(11) NOT NULL,
  `ancien_club_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `joueur_ancien_club`
--

INSERT INTO `joueur_ancien_club` (`joueur_id`, `ancien_club_id`) VALUES
(1, 1),
(1, 2),
(1, 3),
(2, 3),
(2, 7),
(2, 8),
(3, 4),
(3, 5),
(3, 6),
(4, 1),
(4, 10),
(4, 12),
(5, 13),
(5, 14),
(5, 15),
(5, 16),
(6, 17),
(6, 18),
(7, 13),
(7, 14),
(8, 13),
(9, 22),
(9, 23),
(9, 24),
(10, 23),
(10, 26),
(10, 27),
(11, 12),
(11, 28),
(11, 30),
(12, 33),
(12, 34),
(12, 36),
(13, 31),
(13, 32),
(13, 33);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `anciens_clubs`
--
ALTER TABLE `anciens_clubs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nom` (`nom`);

--
-- Index pour la table `equipes`
--
ALTER TABLE `equipes`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `joueurs`
--
ALTER TABLE `joueurs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `equipe_id` (`equipe_id`);

--
-- Index pour la table `joueur_ancien_club`
--
ALTER TABLE `joueur_ancien_club`
  ADD PRIMARY KEY (`joueur_id`,`ancien_club_id`),
  ADD KEY `ancien_club_id` (`ancien_club_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `anciens_clubs`
--
ALTER TABLE `anciens_clubs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `joueurs`
--
ALTER TABLE `joueurs`
  ADD CONSTRAINT `joueurs_ibfk_1` FOREIGN KEY (`equipe_id`) REFERENCES `equipes` (`id`);

--
-- Contraintes pour la table `joueur_ancien_club`
--
ALTER TABLE `joueur_ancien_club`
  ADD CONSTRAINT `joueur_ancien_club_ibfk_1` FOREIGN KEY (`joueur_id`) REFERENCES `joueurs` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `joueur_ancien_club_ibfk_2` FOREIGN KEY (`ancien_club_id`) REFERENCES `anciens_clubs` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
