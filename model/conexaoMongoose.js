const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/reservas_equipamentos')
  .then(() => {
    console.log('Conexão com MongoDB (Mongoose) realizada com sucesso.');
  })
  .catch((error) => {
    console.error('Erro ao conectar no MongoDB:', error.message);
  });

module.exports = mongoose;
