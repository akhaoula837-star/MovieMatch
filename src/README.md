# MovieMatch – Répartition des tâches

##P1:Khaoula Ayari 
##P2:Wiem Abdellaoui



## 1. Travail réalisé par P1

### A. Guards
Dossier : `src/app/core/guards/`

- **auth.guard.ts** : Vérifie si l'utilisateur est authentifié avant d'accéder aux pages protégées.
- **admin.guard.ts** : Vérifie si l'utilisateur possède les droits administrateur.

### B. Services
Dossier : `src/app/core/services/`

- **auth.service.ts** : Gère l'authentification des utilisateurs (connexion, inscription et déconnexion).
- **user.service.ts** : Gère les informations et les données des utilisateurs.
- **favorite.service.ts** : Gère les films favoris des utilisateurs.
- **admin.service.ts** : Gère les fonctionnalités liées à l'administration.

### C. Firestore Rules
Fichier : `firestore.rules`

- Définit les règles de sécurité et contrôle les autorisations d'accès aux données stockées dans Firestore.

### D. Logique de certaines pages
- **login/** : Participation à la logique d'authentification.
- **admin/** : Participation à la logique des fonctionnalités administrateur.

---

## 2. Travail réalisé par P2

### A. Services
Dossier : `src/app/services/`

- **movie.service.ts** : Communique avec l'API TMDB pour récupérer les films, leurs détails et les informations associées.
- **matching.service.ts** : Génère les profils de matching et calcule la compatibilité entre les utilisateurs selon leurs films favoris, genres, acteurs et années de sortie.

### B. Pages
Dossier : `src/app/pages/`

- **register/** : Interface d'inscription.
- **home/** : Interface principale et affichage des films.
- **movie-details/** : Affichage des détails d'un film.
- **favorites/** : Affichage des films favoris.
- **matching/** : Affichage des utilisateurs compatibles.
- **profile/** : Affichage du profil utilisateur.

### C. Components
Dossier : `src/app/components/`

- **movie-card/** : Composant réutilisable pour afficher les informations d'un film sous forme de carte.

### D. Participation aux pages Login et Admin
- **login/** : Développement de l'interface utilisateur.
- **admin/** : Développement de l'interface utilisateur.

---

## 3. Travail réalisé en commun

### A. Models
Dossier : `src/app/models/`

- **user.model.ts** : Définit la structure des données d'un utilisateur.
- **movie.model.ts** : Définit la structure des données d'un film.
- **favorite.model.ts** : Définit la structure des données d'un film favori.

Les modèles ont été développés et adaptés en collaboration.

### B. Routing
Fichiers :
- `app.routes.ts`
- `app.component.ts`

Configuration commune de la navigation entre les différentes pages de l'application, avec une attention particulière à la résolution des conflits Git lors de l'intégration des branches.

---

## 4. Configuration du projet

### Environnements
Dossier : `src/environments/`

- **environment.ts** : 
P1 : configuration Firebase.
P2 : configuration et intégration de l'API TMDB.

### Autres fichiers
- **.gitignore** : Définit les fichiers et dossiers à exclure du suivi Git.
- **README.md** : Présente le projet et documente la répartition du travail.


