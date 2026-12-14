const { DataTypes, Model } = require('sequelize');
const sequelize = require('./conexaoSequelize');

class Reserva extends Model { }

Reserva.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    data_uso: { type: DataTypes.DATEONLY, allowNull: false },
    periodo: { type: DataTypes.STRING, allowNull: false },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' },
    equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false }
  },
  {
    sequelize,
    modelName: 'Reserva',
    freezeTableName: true,
    timestamps: true,
    createdAt: 'criado_em',
    updatedAt: 'atualizado_em'
  }
);

module.exports = Reserva;
