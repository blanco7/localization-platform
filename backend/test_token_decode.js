const axios = require('axios');
const jwt = require('jsonwebtoken');

const API_BASE_URL = 'http://localhost:3001/api';

async function testTokenDecode() {
  console.log('🧪 Test de décodage du token JWT...\n');

  try {
    // Test 1: Se connecter et obtenir un token
    console.log('1️⃣ Connexion pour obtenir un token...');
    let token;
    try {
      const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'test@example.com',
        password: 'password123'
      });
      token = loginResponse.data.data.token;
      console.log('✅ Token obtenu');
      console.log('   Token:', token);
    } catch (error) {
      console.log('❌ Erreur de connexion:', error.response?.data?.message);
      return;
    }

    // Test 2: Décoder le token sans vérification
    console.log('\n2️⃣ Décodage du token (sans vérification)...');
    try {
      const decoded = jwt.decode(token);
      console.log('✅ Token décodé avec succès');
      console.log('   Header:', decoded.header);
      console.log('   Payload:', decoded.payload);
      console.log('   ID utilisateur:', decoded.payload.id);
      console.log('   Expiration:', new Date(decoded.payload.exp * 1000));
      console.log('   Émis le:', new Date(decoded.payload.iat * 1000));
    } catch (error) {
      console.log('❌ Erreur lors du décodage:', error.message);
    }

    // Test 3: Vérifier le token avec la clé secrète
    console.log('\n3️⃣ Vérification du token avec JWT_SECRET...');
    try {
      // Charger les variables d'environnement
      require('dotenv').config();
      const secret = process.env.JWT_SECRET;
      console.log('   JWT_SECRET défini:', secret ? 'Oui' : 'Non');
      console.log('   Longueur du secret:', secret ? secret.length : 0);
      
      const verified = jwt.verify(token, secret);
      console.log('✅ Token vérifié avec succès');
      console.log('   ID utilisateur:', verified.id);
      console.log('   Expiration:', new Date(verified.exp * 1000));
    } catch (error) {
      console.log('❌ Erreur lors de la vérification:', error.message);
      console.log('   Type d\'erreur:', error.name);
    }

    // Test 4: Vérifier si l'utilisateur existe dans la base de données
    console.log('\n4️⃣ Vérification de l\'existence de l\'utilisateur...');
    try {
      const { User } = require('./models');
      const userId = jwt.decode(token).payload.id;
      const user = await User.findByPk(userId);
      
      if (user) {
        console.log('✅ Utilisateur trouvé dans la base de données');
        console.log('   ID:', user.id);
        console.log('   Username:', user.username);
        console.log('   Email:', user.email);
      } else {
        console.log('❌ Utilisateur non trouvé dans la base de données');
        console.log('   ID recherché:', userId);
      }
    } catch (error) {
      console.log('❌ Erreur lors de la vérification de l\'utilisateur:', error.message);
    }

    console.log('\n🎉 Test de décodage terminé !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message);
  }
}

// Exécuter le test
testTokenDecode(); 