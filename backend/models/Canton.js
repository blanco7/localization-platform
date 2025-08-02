'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Canton extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Canton.belongsTo(models.Commune, { foreignKey: 'communeId' });
      Canton.belongsToMany(models.Project, { through: 'ProjectCanton', foreignKey: 'cantonId' });
    }
  }
  Canton.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    communeId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Canton',
    tableName: 'Cantons',
    timestamps: true
  });
  return Canton;
};