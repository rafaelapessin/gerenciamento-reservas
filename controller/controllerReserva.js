const { Participante, Espaco, Reserva } = require('../model/relacionamentos');
const Equipamento = require('../model/Equipamento');

// Tela de gerenciamento de reservas
exports.gerenciar = async function (req, res) {
  try {
    // Lista reservas com status PENDENTE, CONFIRMADA ou CANCELADA
    // Ordenadas pela data de criação, da mais recente para a mais antiga
    const reservas = await Reserva.findAll({
      include: [
        { model: Participante },
        { model: Espaco }
      ],
      order: [['criado_em', 'DESC']]
    });

    // Busca o nome do equipamento no MongoDB a partir do identificador armazenado
    const reservasDetalhadas = [];
    for (const reserva of reservas) {
      let nomeEquipamento = 'Equipamento não encontrado';
      try {
        const equipamento = await Equipamento.findById(reserva.equipamento_mongodb_id, 'nome');
        if (equipamento) {
          nomeEquipamento = equipamento.nome;
        }
      } catch (e) {
        // Caso o ID armazenado não seja um ObjectId válido
        nomeEquipamento = 'Equipamento não encontrado';
      }

      reservasDetalhadas.push({
        id: reserva.id,
        criado_em: reserva.criado_em,
        atualizado_em: reserva.atualizado_em,
        data_uso: reserva.data_uso,
        periodo: reserva.periodo,
        quantidade: reserva.quantidade,
        status: reserva.status,
        participanteNome: reserva.Participante ? reserva.Participante.nome : 'N/D',
        espacoNome: reserva.Espaco ? reserva.Espaco.nome : 'N/D',
        equipamentoNome: nomeEquipamento
      });
    }

    // Quantidade de reservas por espaço cadastrado (incluindo espaços sem reservas)
    // Conta todos os status, consultando os relacionamentos no banco relacional
    const espacos = await Espaco.findAll({ order: [['nome', 'ASC']] });
    const contagemPorEspaco = [];
    for (const espaco of espacos) {
      const total = await Reserva.count({ where: { espaco_id: espaco.id } });
      contagemPorEspaco.push({
        nome: espaco.nome,
        total: total
      });
    }

    res.render('gerenciamentoReservas', {
      titulo: 'Gerenciamento de Reservas',
      reservas: reservasDetalhadas,
      contagemPorEspaco: contagemPorEspaco
    });
  } catch (erro) {
    console.error('Erro ao carregar gerenciamento de reservas:', erro);
    res.status(500).send('Erro ao carregar gerenciamento de reservas.');
  }
};

// Altera status da reserva
exports.alterar_status = async function (req, res) {
  try {
    const id = req.params.id;
    const novoStatus = req.body.status;

    const statusValidos = ['PENDENTE', 'CONFIRMADA', 'CANCELADA'];
    if (!statusValidos.includes(novoStatus)) {
      return res.status(400).send('Status inválido.');
    }

    await Reserva.update({ status: novoStatus }, { where: { id: id } });

    // Após a alteração, voltar à tela de gerenciamento
    res.redirect('/reserva/gerenciar');
  } catch (erro) {
    console.error('Erro ao alterar status da reserva:', erro);
    res.status(500).send('Erro ao alterar status da reserva.');
  }
};
