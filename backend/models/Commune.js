'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Commune extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Commune.belongsTo(models.Prefecture, { foreignKey: 'prefectureId' });
      Commune.hasMany(models.Canton, { foreignKey: 'communeId' });
    }
  }
  Commune.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    prefectureId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Commune',
    tableName: 'Communes',
    timestamps: true
  });
  return Commune;
};