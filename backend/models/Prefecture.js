'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Prefecture extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Prefecture.belongsTo(models.Region, { foreignKey: 'regionId' });
      Prefecture.hasMany(models.Commune, { foreignKey: 'prefectureId' });
    }
  }
  Prefecture.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    regionId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Prefecture',
    tableName: 'Prefectures',
    timestamps: true
  });
  return Prefecture;
};