const fs = require('fs');
const path = require('path');

console.log('🔍 Vérification complète du projet...\n');

// Fonction pour vérifier l'existence d'un fichier
function checkFile(filePath, description) {
  const exists = fs.existsSync(filePath);
  console.log(`${exists ? '✅' : '❌'} ${description}: ${filePath}`);
  return exists;
}

// Fonction pour vérifier l'existence d'un répertoire
function checkDirectory(dirPath, description) {
  const exists = fs.existsSync(dirPath);
  console.log(`${exists ? '✅' : '❌'} ${description}: ${dirPath}`);
  return exists;
}

// Fonction pour vérifier le contenu d'un fichier
function checkFileContent(filePath, description, expectedContent) {
  if (!fs.existsSync(filePath)) {
    console.log(`❌ ${description}: Fichier manquant`);
    return false;
  }
  
  const content = fs.readFileSync(filePath, 'utf8');
  const hasContent = expectedContent.some(content => 
    content.toLowerCase().includes(content.toLowerCase())
  );
  
  console.log(`${hasContent ? '✅' : '❌'} ${description}: ${filePath}`);
  return hasContent;
}

let allChecksPassed = true;

console.log('📁 Structure du projet:');
allChecksPassed &= checkDirectory('backend', 'Backend directory');
allChecksPassed &= checkDirectory('frontend', 'Frontend directory');
allChecksPassed &= checkDirectory('database', 'Database directory');
allChecksPassed &= checkDirectory('docs', 'Documentation directory');

console.log('\n🔧 Backend:');
allChecksPassed &= checkFile('backend/app.js', 'App configuration');
allChecksPassed &= checkFile('backend/server.js', 'Server entry point');
allChecksPassed &= checkFile('backend/package.json', 'Backend package.json');
allChecksPassed &= checkDirectory('backend/models', 'Models directory');
allChecksPassed &= checkDirectory('backend/routes', 'Routes directory');
allChecksPassed &= checkDirectory('backend/migrations', 'Migrations directory');

console.log('\n🏗️  Modèles backend:');
allChecksPassed &= checkFile('backend/models/Region.js', 'Region model');
allChecksPassed &= checkFile('backend/models/Prefecture.js', 'Prefecture model');
allChecksPassed &= checkFile('backend/models/Commune.js', 'Commune model');
allChecksPassed &= checkFile('backend/models/Canton.js', 'Canton model');
allChecksPassed &= checkFile('backend/models/Project.js', 'Project model');
allChecksPassed &= checkFile('backend/models/User.js', 'User model');

console.log('\n🛣️  Routes backend:');
allChecksPassed &= checkFile('backend/routes/geographic.js', 'Geographic routes');
allChecksPassed &= checkFile('backend/routes/projects.js', 'Projects routes');
allChecksPassed &= checkFile('backend/routes/auth.js', 'Auth routes');

console.log('\n🎨 Frontend:');
allChecksPassed &= checkFile('frontend/package.json', 'Frontend package.json');
allChecksPassed &= checkDirectory('frontend/src', 'Frontend source');
allChecksPassed &= checkDirectory('frontend/src/components', 'Frontend components');
allChecksPassed &= checkDirectory('frontend/src/pages', 'Frontend pages');
allChecksPassed &= checkDirectory('frontend/src/utils', 'Frontend utils');

console.log('\n📝 Composants frontend:');
allChecksPassed &= checkFile('frontend/src/components/projects/ProjectForm.jsx', 'Project form component');
allChecksPassed &= checkFile('frontend/src/pages/Dashboard.jsx', 'Dashboard page');
allChecksPassed &= checkFile('frontend/src/utils/api.js', 'API utilities');

console.log('\n🗄️  Base de données:');
allChecksPassed &= checkFile('database/geographic_data.js', 'Geographic data');
allChecksPassed &= checkFile('database/seed.js', 'Database seeder');
allChecksPassed &= checkFile('database/setup.js', 'Database setup');

console.log('\n📚 Documentation:');
allChecksPassed &= checkFile('docs/GEOGRAPHIC_ENTITIES.md', 'Geographic entities documentation');

console.log('\n🧪 Tests:');
allChecksPassed &= checkFile('test_api.js', 'API test script');

console.log('\n📋 Vérification du contenu:');

// Vérifier que le modèle Project n'a plus les champs latitude/longitude
const projectModelContent = fs.readFileSync('backend/models/Project.js', 'utf8');
const hasNoLatLng = !projectModelContent.includes('latitude') && !projectModelContent.includes('longitude');
console.log(`${hasNoLatLng ? '✅' : '❌'} Modèle Project: Sans champs latitude/longitude`);

// Vérifier que le formulaire frontend utilise les entités géographiques
const projectFormContent = fs.readFileSync('frontend/src/components/projects/ProjectForm.jsx', 'utf8');
const hasGeographicEntities = projectFormContent.includes('selectedRegion') && 
                             projectFormContent.includes('selectedPrefecture') &&
                             projectFormContent.includes('selectedCommune') &&
                             projectFormContent.includes('selectedCantons');
console.log(`${hasGeographicEntities ? '✅' : '❌'} Formulaire frontend: Utilise les entités géographiques`);

// Vérifier que les routes géographiques sont configurées
const appContent = fs.readFileSync('backend/app.js', 'utf8');
const hasGeographicRoutes = appContent.includes('geographicRoutes');
console.log(`${hasGeographicRoutes ? '✅' : '❌'} Routes géographiques: Configurées dans app.js`);

console.log('\n🎯 Résumé:');
if (allChecksPassed && hasNoLatLng && hasGeographicEntities && hasGeographicRoutes) {
  console.log('✅ Tous les tests ont réussi !');
  console.log('\n📋 Prochaines étapes:');
  console.log('   1. Démarrer le backend: cd backend && npm start');
  console.log('   2. Démarrer le frontend: cd frontend && npm run dev');
  console.log('   3. Tester l\'application avec les nouvelles entités géographiques');
  console.log('   4. Créer un compte utilisateur et tester le formulaire de projet');
} else {
  console.log('❌ Certains tests ont échoué. Veuillez vérifier les fichiers manquants ou incorrects.');
}

console.log('\n🔗 URLs:');
console.log('   - Backend API: http://localhost:3001');
console.log('   - Frontend: http://localhost:5173 (ou port Vite)');
console.log('   - Health check: http://localhost:3001/api/health'); 