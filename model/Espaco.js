const { DataTypes, Model } = require('sequelize');
const sequelize = require('./conexaoSequelize');

class Espaco extends Model { }

Espaco.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    nome: { type: DataTypes.STRING, allowNull: false },
    localizacao: { type: DataTypes.STRING, allowNull: false },
    capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false }
  },
  {
    sequelize,
    modelName: 'Espaco',
    freezeTableName: true,
    timestamps: true,
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em'
  }
);

module.exports = Espaco;
