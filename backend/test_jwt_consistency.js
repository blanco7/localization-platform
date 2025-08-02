const jwt = require('jsonwebtoken');
require('dotenv').config();

console.log('🧪 Test de cohérence JWT...\n');

// Vérifier les variables d'environnement
console.log('📋 Variables d\'environnement:');
console.log('   JWT_SECRET:', process.env.JWT_SECRET ? 'Défini' : 'Non défini');
console.log('   JWT_EXPIRE:', process.env.JWT_EXPIRE || 'Non défini');
console.log('   JWT_EXPIRES_IN:', process.env.JWT_EXPIRES_IN || 'Non défini');

if (!process.env.JWT_SECRET) {
  console.log('\n❌ JWT_SECRET n\'est pas défini !');
  process.exit(1);
}

// Test 1: Générer un token
console.log('\n1️⃣ Génération d\'un token...');
try {
  const payload = { id: 1 };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
  console.log('✅ Token généré avec succès');
  console.log('   Token:', token);
  console.log('   Longueur:', token.length);
} catch (error) {
  console.log('❌ Erreur lors de la génération:', error.message);
  process.exit(1);
}

// Test 2: Vérifier le token
console.log('\n2️⃣ Vérification du token...');
try {
  const payload = { id: 1 };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log('✅ Token vérifié avec succès');
  console.log('   ID:', decoded.id);
  console.log('   Expiration:', new Date(decoded.exp * 1000));
} catch (error) {
  console.log('❌ Erreur lors de la vérification:', error.message);
  process.exit(1);
}

// Test 3: Simuler le processus complet
console.log('\n3️⃣ Test du processus complet...');
try {
  // Simuler la génération dans authController
  const userId = 1;
  const generatedToken = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
  console.log('✅ Token généré par authController');
  
  // Simuler la vérification dans middleware
  const decoded = jwt.verify(generatedToken, process.env.JWT_SECRET);
  console.log('✅ Token vérifié par middleware');
  console.log('   ID utilisateur:', decoded.id);
  
  if (decoded.id === userId) {
    console.log('✅ ID utilisateur cohérent');
  } else {
    console.log('❌ ID utilisateur incohérent');
  }
} catch (error) {
  console.log('❌ Erreur dans le processus complet:', error.message);
  process.exit(1);
}

console.log('\n🎉 Test de cohérence JWT terminé avec succès !');
console.log('\n📋 Résumé:');
console.log('   ✅ JWT_SECRET défini');
console.log('   ✅ Génération fonctionnelle');
console.log('   ✅ Vérification fonctionnelle');
console.log('   ✅ Processus complet fonctionnel'); 