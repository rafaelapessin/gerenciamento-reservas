const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'reservas_equipamentos', // schema / banco de dados
  'fullstack',             // usuário
  'senha_fullstack',       // senha
  {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
      allowPublicKeyRetrieval: true
    }
  }
);

sequelize.authenticate().then(() => {
  console.log('Conexão com MySQL (Sequelize) realizada com sucesso.');
}).catch((error) => {
  console.error('Erro ao conectar no MySQL:', error.message);
});

module.exports = sequelize;
