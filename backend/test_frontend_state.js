const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api';

async function testFrontendState() {
  console.log('🧪 Test de l\'état d\'authentification du frontend...\n');

  try {
    // Test 1: Simuler la connexion frontend
    console.log('1️⃣ Simulation de la connexion frontend...');
    let token;
    try {
      const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'test@example.com',
        password: 'password123'
      });
      
      // Simuler le stockage frontend
      const userData = loginResponse.data.data;
      token = userData.token;
      
      console.log('✅ Connexion simulée');
      console.log('   Token stocké:', token ? 'Oui' : 'Non');
      console.log('   User stocké:', userData.user ? 'Oui' : 'Non');
      console.log('   Username:', userData.user?.username);
      
      // Simuler localStorage
      const mockLocalStorage = {
        token: token,
        user: JSON.stringify(userData.user)
      };
      
      console.log('   localStorage.token:', mockLocalStorage.token ? 'Présent' : 'Absent');
      console.log('   localStorage.user:', mockLocalStorage.user ? 'Présent' : 'Absent');
      
    } catch (error) {
      console.log('❌ Erreur de connexion:', error.response?.data?.message);
      return;
    }

    // Test 2: Simuler la requête frontend avec intercepteur
    console.log('\n2️⃣ Simulation de la requête frontend...');
    try {
      // Créer une instance axios comme le frontend
      const api = axios.create({
        baseURL: API_BASE_URL,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Simuler l'intercepteur du frontend
      api.interceptors.request.use(
        (config) => {
          const storedToken = token; // Simuler localStorage.getItem('token')
          if (storedToken) {
            config.headers.Authorization = `Bearer ${storedToken}`;
            console.log('   ✅ Token ajouté aux headers');
            console.log('   Authorization:', config.headers.Authorization);
          } else {
            console.log('   ❌ Token non trouvé dans localStorage');
          }
          return config;
        },
        (error) => {
          return Promise.reject(error);
        }
      );

      // Test de création de projet
      const projectData = {
        title: 'Projet Test Frontend State',
        description: 'Description du projet test',
        status: 'planning',
        cantonIds: [1]
      };

      console.log('   Envoi de la requête de création...');
      const createResponse = await api.post('/projects', projectData);
      
      console.log('✅ Projet créé avec succès');
      console.log('   ID:', createResponse.data.id);
      console.log('   Titre:', createResponse.data.title);
      
    } catch (error) {
      console.log('❌ Erreur lors de la création du projet:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   Headers envoyés:', error.config?.headers);
    }

    console.log('\n🎉 Test de l\'état frontend terminé !');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', error.response.data);
    }
  }
}

// Exécuter le test
testFrontendState(); 