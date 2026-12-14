const sequelize = require('./conexaoSequelize');
const Participante = require('./Participante');
const Espaco = require('./Espaco');
const Reserva = require('./Reserva');

// Participante 1:N Reserva (ambos os lados)
Participante.hasMany(Reserva, {
  foreignKey: { name: 'participante_id', allowNull: false }
});
Reserva.belongsTo(Participante, {
  foreignKey: { name: 'participante_id', allowNull: false }
});

// Espaco 1:N Reserva (ambos os lados)
Espaco.hasMany(Reserva, {
  foreignKey: { name: 'espaco_id', allowNull: false }
});
Reserva.belongsTo(Espaco, {
  foreignKey: { name: 'espaco_id', allowNull: false }
});

sequelize.sync({ alter: true }).then(() => {
  console.log('Modelos relacionais sincronizados com o banco de dados.');
}).catch((error) => {
  console.error('Erro ao sincronizar modelos relacionais:', error.message);
});

module.exports = { sequelize, Participante, Espaco, Reserva };
