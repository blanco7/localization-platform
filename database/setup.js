const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Configuration de la base de données...');

try {
  // Changer vers le répertoire backend
  process.chdir(path.join(__dirname, '../backend'));
  
  console.log('📁 Répertoire backend:', process.cwd());
  
  // Exécuter les migrations
  console.log('\n🔄 Exécution des migrations...');
  execSync('npx sequelize-cli db:migrate:undo:all', { stdio: 'inherit' });
  execSync('npx sequelize-cli db:migrate', { stdio: 'inherit' });
  
  console.log('✅ Migrations terminées');
  
  // Peupler la base de données
  console.log('\n🌱 Peuplement de la base de données...');
  execSync('node ../database/seed.js', { stdio: 'inherit' });
  
  console.log('\n🎉 Configuration de la base de données terminée avec succès !');
  console.log('\n📋 Prochaines étapes :');
  console.log('   1. Démarrer le serveur backend : npm start');
  console.log('   2. Démarrer le frontend : cd ../frontend && npm run dev');
  console.log('   3. Tester l\'application avec les nouvelles entités géographiques');
  
} catch (error) {
  console.error('❌ Erreur lors de la configuration:', error.message);
  process.exit(1);
} 