# Guide de Débogage - Problème de Création de Projet

## 🎯 Problème Identifié

Le bouton "Ajouter" reste bloqué sur "Ajout en cours" lors de la création d'un projet.

## 🔍 Étapes de Débogage

### 1. Vérifier l'Authentification

**Ouvrez la console du navigateur (F12) et vérifiez :**

1. **Accédez à l'application :** http://localhost:5173
2. **Connectez-vous** avec vos identifiants
3. **Vérifiez dans la console :**
   ```javascript
   // Dans la console du navigateur
   console.log('Token:', localStorage.getItem('token'));
   console.log('User:', localStorage.getItem('user'));
   ```

**Résultat attendu :**
- Token : Une chaîne longue (ex: "eyJhbGciOiJIUzI1NiIs...")
- User : Un objet JSON avec les données utilisateur

### 2. Tester la Création de Projet

1. **Ouvrez la console du navigateur**
2. **Cliquez sur "Add New Project"**
3. **Remplissez le formulaire :**
   - Titre : "Projet Test"
   - Description : "Description test"
   - Région : "Région Maritime"
   - Préfecture : "Préfecture du Golfe"
   - Commune : "Commune de Lomé"
   - Cantons : Cochez "Canton de Lomé-Centre"
4. **Cliquez sur "Ajouter"**
5. **Observez la console** pour les messages de débogage

### 3. Messages de Débogage Attendus

**Dans la console, vous devriez voir :**
```
Création du projet avec les données: {title: "Projet Test", description: "Description test", status: "planning", cantonIds: [1]}
```

**Si vous voyez une erreur, elle ressemblera à :**
```
Error creating project: Error: Request failed with status code 403
Error details: {message: "Invalid or expired token"}
```

### 4. Solutions Possibles

#### A. Problème d'Authentification
**Symptôme :** Erreur 403 "Invalid or expired token"

**Solution :**
1. **Déconnectez-vous** et reconnectez-vous
2. **Vérifiez que le token est présent :**
   ```javascript
   localStorage.getItem('token')
   ```

#### B. Problème de Données
**Symptôme :** Erreur 400 avec message de validation

**Solution :**
1. **Vérifiez que tous les champs sont remplis**
2. **Assurez-vous qu'au moins un canton est sélectionné**

#### C. Problème de Réseau
**Symptôme :** Erreur de connexion ou timeout

**Solution :**
1. **Vérifiez que le backend fonctionne :** http://localhost:3001/api/health
2. **Redémarrez le backend si nécessaire**

### 5. Test Manuel de l'API

**Dans la console du navigateur, testez :**

```javascript
// Test de l'API de création de projet
fetch('http://localhost:3001/api/projects', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  },
  body: JSON.stringify({
    title: 'Test API',
    description: 'Test description',
    status: 'planning',
    cantonIds: [1]
  })
})
.then(response => response.json())
.then(data => console.log('Réponse:', data))
.catch(error => console.error('Erreur:', error));
```

### 6. Vérifications Supplémentaires

#### Backend
- **Port 3001 accessible :** http://localhost:3001
- **Health check :** http://localhost:3001/api/health
- **Base de données :** Vérifiez les logs du backend

#### Frontend
- **Port 5173 accessible :** http://localhost:5173
- **Console sans erreurs :** F12 → Console
- **Réseau :** F12 → Network → Vérifiez les requêtes

## 🐛 Messages d'Erreur Courants

### "Invalid or expired token"
- **Cause :** Token manquant ou expiré
- **Solution :** Reconnectez-vous

### "Access token required"
- **Cause :** Token non envoyé
- **Solution :** Vérifiez l'authentification

### "Validation error"
- **Cause :** Données manquantes ou invalides
- **Solution :** Vérifiez tous les champs du formulaire

### "Network error"
- **Cause :** Backend inaccessible
- **Solution :** Redémarrez le backend

## 📋 Rapport de Débogage

**Remplissez ce rapport et partagez-le :**

```
✅ Backend accessible : Oui/Non
✅ Frontend accessible : Oui/Non
✅ Utilisateur connecté : Oui/Non
✅ Token présent : Oui/Non
✅ Formulaire se charge : Oui/Non
✅ Erreur console : [Message d'erreur]
✅ Erreur réseau : [Message d'erreur]
```

## 🎯 Prochaines Étapes

1. **Suivez les étapes de débogage ci-dessus**
2. **Notez les messages d'erreur exacts**
3. **Partagez le rapport de débogage**
4. **Nous pourrons alors identifier la cause précise** 