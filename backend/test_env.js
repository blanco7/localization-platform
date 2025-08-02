require('dotenv').config();

console.log('🔍 Vérification des variables d\'environnement du backend...\n');

console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Défini' : 'Non défini');
console.log('JWT_EXPIRES_IN:', process.env.JWT_EXPIRES_IN || 'Non défini');
console.log('JWT_EXPIRE:', process.env.JWT_EXPIRE || 'Non défini');

if (!process.env.JWT_SECRET) {
  console.log('\n❌ JWT_SECRET n\'est pas défini !');
  console.log('Cela explique pourquoi les tokens sont invalides.');
  console.log('\n📋 Solution:');
  console.log('1. Vérifiez que le fichier .env existe dans le dossier backend');
  console.log('2. Assurez-vous que JWT_SECRET est défini dans le fichier .env');
  console.log('3. Redémarrez le serveur backend');
} else {
  console.log('\n✅ JWT_SECRET est défini');
  console.log('Le problème pourrait être ailleurs...');
}

console.log('\n📋 Variables d\'environnement complètes:');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('PORT:', process.env.PORT);
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_NAME:', process.env.DB_NAME); 