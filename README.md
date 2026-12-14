# 🚗 Auto Roua — Agence de location de voitures

## 1. Présentation du projet

Auto Roua est un site web de location de voitures développé
dans le cadre du TP de développement web à l'ENET'Com.

Ce projet permet aux utilisateurs de consulter un catalogue
de véhicules, de rechercher une voiture selon leurs besoins,
de simuler une réservation et de générer un devis imprimable.

Le site est développé progressivement en quatre parties afin
de découvrir les différentes technologies du développement web.

## 2. Réalisation

- Nom et prénom : Roua Ayadi
- Établissement : ENET'Com
- Université : Université de Sfax
- Module : Développement Web
- Séance : TP 1

## 3. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure des pages web |
| CSS3 | Mise en forme et personnalisation |
| JavaScript | Interactions, calcul et validation |
| Bootstrap 5 | Interface responsive |
| jQuery | Manipulation des éléments HTML |
| Select2 | Listes déroulantes avec recherche |
| DataTables | Recherche, tri et pagination |
| CSV | Stockage des données des véhicules |
| SessionStorage | Transmission des données du devis |
| Git et GitHub | Gestion des versions |
| ChatGPT | Assistance au développement |

## 4. Architecture du projet

```text
location-voiture/
├── index.html
├── index2.html
├── catalogue.html
├── contact.html
├── devis.html
├── style.css
├── script.js
├── data/
│   └── vehicles.csv
├── images/
│   ├── citadine.jpg
│   ├── berline.jpg
│   └── commerciale.jpg
└── README.md
```

## 5. Étapes de réalisation

### Partie 1 — HTML, CSS et JavaScript

Création de la première version du site dans index.html.

- Présentation de l'agence
- Menu de navigation
- Affichage des catégories de véhicules
- Tableau du catalogue
- Formulaire de réservation
- Calcul du prix de location
- Validation des données saisies

### Partie 2 — Bootstrap

Création d'une deuxième version dans index2.html.

- Intégration de Bootstrap
- Utilisation du système Grid
- Création des Cards
- Ajout d'un Carousel
- Amélioration du formulaire
- Adaptation aux différentes tailles d'écran

### Partie 3 — Bibliothèques JavaScript

Intégration de Select2 et DataTables.

- Recherche dans les listes déroulantes
- Listes dépendantes selon la catégorie
- Récupération automatique du prix journalier
- Recherche dans le catalogue
- Tri des véhicules
- Pagination des résultats

### Partie 4 — CSV et intelligence artificielle

- Création d'un fichier CSV contenant 50 véhicules
- Chargement dynamique avec Fetch API
- Affichage de la disponibilité
- Création de la page Contact
- Validation JavaScript du formulaire de contact
- Génération automatique d'un devis
- Impression du devis
- Intégration de trois améliorations assistées par l'IA

## 6. Gestion des véhicules

Les informations des véhicules sont enregistrées dans
le fichier data/vehicles.csv.

Les données sont simulées dans le cadre du TP.

| Catégorie | Disponibles | Indisponibles | Total |
|---|---:|---:|---:|
| Citadine | 16 | 4 | 20 |
| Berline | 14 | 3 | 17 |
| Commerciale | 10 | 3 | 13 |
| Total | 40 | 10 | 50 |

Chaque véhicule possède les informations suivantes :

- Identifiant
- Catégorie
- Marque
- Modèle
- Puissance
- Prix journalier
- Disponibilité

Seuls les véhicules disponibles peuvent être sélectionnés
dans le formulaire de réservation.

## 7. Fonctionnement de la réservation

L'utilisateur sélectionne une catégorie, un véhicule et les
dates de location.

Le prix est calculé selon la formule suivante :

Prix total = Nombre de jours × Prix journalier

Exemple :

- Véhicule : Volkswagen Passat
- Prix journalier : 200 DT
- Durée : 3 jours
- Prix total : 600 DT

Une réservation avec une date de début et une date de fin
identiques correspond à une journée de location.

Après validation, les informations sont enregistrées
temporairement dans sessionStorage puis affichées dans
la page devis.html.

Le devis peut être imprimé ou enregistré au format PDF.

## 8. Améliorations réalisées avec l'intelligence artificielle

### Amélioration 1 — Modernisation de l'interface graphique

#### Prompt utilisé

> Améliore le design de mon site de location de voitures
> Auto Roua en utilisant CSS et Bootstrap. Je souhaite une
> interface professionnelle avec une palette bleu nuit et
> bleu clair, une navigation moderne, des cartes avec des
> animations au survol et une mise en page adaptée aux
> téléphones. Conserve les fonctionnalités existantes.

#### Proposition de l'IA

Utiliser des dégradés de couleurs, des ombres, des bordures
arrondies et des transitions CSS pour améliorer l'apparence
du site.

#### Version intégrée

Les modifications sont intégrées dans style.css avec
la classe modern.

Extrait du code intégré :

```css
.modern #categories .card {
    transition: transform 0.3s, box-shadow 0.3s;
}

.modern #categories .card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(15, 23, 42, 0.18);
}
```

#### Fonctionnement

Lors du passage de la souris sur une carte, celle-ci se
déplace légèrement vers le haut. Les règles CSS responsive
adaptent également l'affichage aux petits écrans.

### Amélioration 2 — Filtres avancés du catalogue

#### Prompt utilisé

> Ajoute à mon catalogue de location de voitures des filtres
> dynamiques par catégorie, disponibilité et prix journalier
> maximal. Utilise JavaScript, Bootstrap et DataTables.
> Les résultats doivent être actualisés automatiquement,
> avec un bouton permettant de réinitialiser les filtres.

#### Proposition de l'IA

Ajouter trois critères de recherche personnalisés à DataTables
et utiliser JavaScript pour filtrer les véhicules en temps réel.

#### Version intégrée

Les filtres sont intégrés dans catalogue.html avec
la méthode search.fixed() de DataTables.

Extrait du code intégré :

```javascript
const conditionCategorie =
    categorieChoisie === "" ||
    categorie === categorieChoisie;

const conditionDisponibilite =
    disponibiliteChoisie === "" ||
    disponible === disponibiliteChoisie;

const conditionPrix =
    prixMax === "" ||
    prix <= Number(prixMax);

return conditionCategorie &&
       conditionDisponibilite &&
       conditionPrix;
```

#### Fonctionnement

L'utilisateur peut combiner plusieurs critères de recherche.
Le tableau affiche uniquement les véhicules qui respectent
toutes les conditions sélectionnées.

Le bouton Réinitialiser permet de retrouver le catalogue complet.

### Amélioration 3 — Réservation intelligente

#### Prompt utilisé

> Améliore mon formulaire de réservation avec JavaScript
> pour calculer automatiquement le prix lorsque le véhicule
> ou les dates changent, empêcher la sélection des dates
> passées et vérifier les informations du client avant
> la génération du devis.

#### Proposition de l'IA

Utiliser des événements JavaScript pour détecter les changements
du formulaire et effectuer automatiquement les calculs et
les contrôles nécessaires.

#### Version intégrée

Les modifications sont intégrées dans index2.html et script.js.

Extrait du code intégré :

```javascript
$('#voiture').on('change', actualiserPrix);

$('#dateDebut').on('change', actualiserPrix);

$('#dateFin').on('change', actualiserPrix);
```

#### Fonctionnement

Le prix total est actualisé automatiquement lorsque
l'utilisateur modifie le véhicule ou les dates.

Le formulaire contrôle également :

- Les dates passées
- La cohérence des dates
- Le nom du client
- Le numéro de téléphone de huit chiffres
- Les champs obligatoires

## 9. Installation et exécution

### Prérequis

- Visual Studio Code
- Extension Live Server
- Navigateur web
- Connexion Internet pour charger les bibliothèques CDN

### Cloner le projet

```bash
git clone https://github.com/rouaayadi15/tp_web_location_voiture.git
```

### Accéder au projet

```bash
cd tp_web_location_voiture
```

### Ouvrir le projet dans Visual Studio Code

```bash
code .
```

### Lancer le site

1. Ouvrir le dossier du projet dans Visual Studio Code.
2. Faire un clic droit sur index2.html.
3. Choisir Open with Live Server.
4. Tester les différentes fonctionnalités du site.

L'utilisation d'un serveur local est nécessaire pour charger
le fichier CSV avec Fetch API.

La première version du projet reste accessible depuis index.html.

## 10. Scénarios de test

| Test | Résultat attendu |
|---|---|
| Ouvrir le catalogue | Affichage de 50 véhicules |
| Rechercher Renault | Affichage des véhicules Renault |
| Filtrer par Berline disponible | 14 véhicules |
| Sélectionner une date passée | Réservation refusée |
| Sélectionner une durée de 3 jours à 200 DT | Total de 600 DT |
| Saisir un téléphone de 7 chiffres | Message d'erreur |
| Valider une réservation correcte | Génération du devis |
| Cliquer sur Imprimer | Ouverture de la fenêtre d'impression |
| Envoyer un formulaire de contact vide | Message d'erreur |

## 11. Limites du projet

Le projet fonctionne comme une application web statique.

Les réservations et les demandes de contact sont simulées.
Aucune base de données réelle et aucun serveur applicatif
ne sont utilisés.

Les informations du devis sont conservées temporairement
dans le navigateur.

## 12. Documentation consultée

- [Bootstrap](https://getbootstrap.com/)
- [Select2](https://select2.org/)
- [DataTables](https://datatables.net/)
- [jQuery](https://jquery.com/)
- [Énoncé du TP](https://cours-web.onebyte.tn/TP_S1/TP_Developpement_Web_Seance_1.html)

## 13. Conclusion

Ce mini-projet m'a permis de développer progressivement
un site web interactif de location de voitures, de maîtriser
les bases du développement web et d'intégrer différentes
bibliothèques JavaScript.

Il m'a également permis de découvrir la manipulation des
fichiers CSV, la gestion des versions avec Git et l'utilisation
de l'intelligence artificielle comme outil d'assistance au
développement.