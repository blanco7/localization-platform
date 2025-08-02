# Entités Géographiques du Togo

## Vue d'ensemble

Le système a été mis à jour pour utiliser les entités géographiques administratives du Togo au lieu des coordonnées latitude/longitude. Cette approche est plus adaptée au contexte togolais et permet une meilleure organisation des projets par zones géographiques.

## Structure des entités

### Hiérarchie géographique
```
Région
├── Préfecture
    ├── Commune
        └── Canton
```

### Entités disponibles

#### Régions (5)
- Région Maritime
- Région des Plateaux
- Région Centrale
- Région de la Kara
- Région des Savanes

#### Préfectures (30)
Chaque région contient plusieurs préfectures. Par exemple :
- **Région Maritime** : Préfecture du Golfe, Préfecture de l'Ave, etc.
- **Région des Plateaux** : Préfecture d'Amou, Préfecture de Danyi, etc.

#### Communes
Chaque préfecture contient plusieurs communes.

#### Cantons
Chaque commune contient plusieurs cantons.

## Modifications apportées

### Backend

#### Nouveaux modèles
- `Region.js` - Modèle pour les régions
- `Prefecture.js` - Modèle pour les préfectures
- `Commune.js` - Modèle pour les communes
- `Canton.js` - Modèle pour les cantons

#### Nouvelles routes API
- `GET /api/geographic/regions` - Liste des régions
- `GET /api/geographic/prefectures?regionId=X` - Préfectures d'une région
- `GET /api/geographic/communes?prefectureId=X` - Communes d'une préfecture
- `GET /api/geographic/cantons?communeId=X` - Cantons d'une commune

#### Modifications du modèle Project
- Suppression des champs `latitude`, `longitude`, `address`
- Ajout de la relation many-to-many avec `Canton` via `ProjectCanton`

### Frontend

#### Nouveau formulaire de projet
- Remplacement des champs latitude/longitude par des sélecteurs hiérarchiques
- Sélection en cascade : Région → Préfecture → Commune → Cantons
- Interface utilisateur intuitive avec validation

#### Nouvelles fonctionnalités
- Chargement dynamique des données géographiques
- Sélection multiple de cantons
- Validation des champs obligatoires

## Installation et configuration

### 1. Mise à jour de la base de données
```bash
cd database
node setup.js
```

### 2. Démarrer les services
```bash
# Backend
cd backend
npm start

# Frontend (nouveau terminal)
cd frontend
npm run dev
```

## Utilisation

### Création d'un projet
1. Accéder au dashboard
2. Cliquer sur "Add New Project"
3. Remplir le formulaire :
   - Titre et description
   - Sélectionner la région
   - Sélectionner la préfecture
   - Sélectionner la commune
   - Sélectionner un ou plusieurs cantons
   - Choisir le statut
4. Cliquer sur "Ajouter"

### API Endpoints

#### Récupérer les régions
```bash
GET /api/geographic/regions
Authorization: Bearer <token>
```

#### Récupérer les préfectures d'une région
```bash
GET /api/geographic/prefectures?regionId=1
Authorization: Bearer <token>
```

#### Récupérer les communes d'une préfecture
```bash
GET /api/geographic/communes?prefectureId=1
Authorization: Bearer <token>
```

#### Récupérer les cantons d'une commune
```bash
GET /api/geographic/cantons?communeId=1
Authorization: Bearer <token>
```

## Avantages de cette approche

1. **Contexte local** : Utilise la structure administrative togolaise
2. **Précision** : Permet une localisation précise par canton
3. **Flexibilité** : Supporte les projets multi-cantons
4. **Évolutivité** : Facilite l'intégration future de GeoJSON/Shapefiles
5. **Simplicité** : Interface utilisateur intuitive

## Prochaines étapes

1. **Intégration GeoJSON** : Ajouter les coordonnées géographiques des cantons
2. **Visualisation cartographique** : Afficher les projets sur une carte
3. **Filtres géographiques** : Permettre de filtrer les projets par zone
4. **Rapports géographiques** : Générer des statistiques par région/préfecture

## Données de test

Le système inclut des données de test pour toutes les entités géographiques du Togo :
- 5 régions
- 30 préfectures
- 30 communes (échantillon)
- 30 cantons (échantillon)

Ces données peuvent être étendues avec les données complètes de l'administration togolaise. 