const fs = require('fs');
const path = require('path');
const basename = path.basename(__filename);
const sequelize = require('../config/database');
const db = {};

// Charge dynamiquement tous les modèles
fs.readdirSync(__dirname)
  .filter(file =>
    file !== basename &&
    file.endsWith('.js') &&
    file !== 'index.js' &&
    file[0] !== '.' // ignore les fichiers cachés
  )
  .forEach(file => {
    const modelDef = require(path.join(__dirname, file));
    // Vérifie que c'est bien une fonction (modèle Sequelize)
    if (typeof modelDef === 'function') {
      const model = modelDef(sequelize, require('sequelize').DataTypes);
      db[model.name] = model;
    }
  });

// Applique les associations
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = require('sequelize');

module.exports = db;