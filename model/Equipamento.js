const mongoose = require('./conexaoMongoose');

const EquipamentoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  categoria: { type: String, required: true },
  quantidade_disponivel: { type: Number, required: true, min: 0 },
  detalhes: { type: mongoose.Schema.Types.Mixed, required: false }
}, {
  timestamps: { createdAt: 'criado_em', updatedAt: 'atualizado_em' }
});

// Índice de texto no campo nome (para pesquisa)
EquipamentoSchema.index({ nome: 'text' });

const Equipamento = mongoose.model('Equipamento', EquipamentoSchema);

module.exports = Equipamento;
