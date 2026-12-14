const { DataTypes, Model } = require('sequelize');
const sequelize = require('./conexaoSequelize');

class Participante extends Model { }

Participante.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    telefone: { type: DataTypes.STRING, allowNull: true }
  },
  {
    sequelize,
    modelName: 'Participante',
    freezeTableName: true,
    timestamps: true,
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em'
  }
);

module.exports = Participante;
