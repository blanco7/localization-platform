'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ProjectCanton extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here si besoin
    }
  }
  ProjectCanton.init({
    projectId: DataTypes.INTEGER,
    cantonId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'ProjectCanton',
    tableName: 'ProjectCantons',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });
  return ProjectCanton;
};