const { Region, Prefecture, Commune, Canton } = require('../backend/models');
const { regions, prefectures, communes, cantons } = require('./geographic_data');

async function seedDatabase() {
  try {
    console.log('🌱 Début du peuplement de la base de données...');

    // Supprimer les données existantes (optionnel)
    console.log('🗑️  Suppression des données existantes...');
    await Canton.destroy({ where: {} });
    await Commune.destroy({ where: {} });
    await Prefecture.destroy({ where: {} });
    await Region.destroy({ where: {} });

    // Insérer les régions
    console.log('📍 Insertion des régions...');
    await Region.bulkCreate(regions);
    console.log(`✅ ${regions.length} régions insérées`);

    // Insérer les préfectures
    console.log('🏛️  Insertion des préfectures...');
    await Prefecture.bulkCreate(prefectures);
    console.log(`✅ ${prefectures.length} préfectures insérées`);

    // Insérer les communes
    console.log('🏘️  Insertion des communes...');
    await Commune.bulkCreate(communes);
    console.log(`✅ ${communes.length} communes insérées`);

    // Insérer les cantons
    console.log('🏠 Insertion des cantons...');
    await Canton.bulkCreate(cantons);
    console.log(`✅ ${cantons.length} cantons insérées`);

    console.log('🎉 Peuplement de la base de données terminé avec succès !');
    
    // Afficher un résumé
    const regionCount = await Region.count();
    const prefectureCount = await Prefecture.count();
    const communeCount = await Commune.count();
    const cantonCount = await Canton.count();
    
    console.log('\n📊 Résumé de la base de données :');
    console.log(`   Régions: ${regionCount}`);
    console.log(`   Préfectures: ${prefectureCount}`);
    console.log(`   Communes: ${communeCount}`);
    console.log(`   Cantons: ${cantonCount}`);

  } catch (error) {
    console.error('❌ Erreur lors du peuplement de la base de données:', error);
    process.exit(1);
  }
}

// Exécuter le script si appelé directement
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('✅ Script terminé avec succès');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Erreur:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase }; 