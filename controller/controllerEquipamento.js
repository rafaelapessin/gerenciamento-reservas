const Equipamento = require('../model/Equipamento');
const { Participante, Espaco, Reserva } = require('../model/relacionamentos');

// Detalhes de equipamento (por ID na URL)
exports.detalhe = async function (req, res) {
  try {
    const equipamento = await Equipamento.findById(req.params.id);

    if (!equipamento) {
      return res.status(404).send('Equipamento não encontrado.');
    }

    // Converte detalhes (Mixed) em lista de pares chave/valor para exibição
    let detalhesLista = [];
    if (equipamento.detalhes && typeof equipamento.detalhes === 'object') {
      detalhesLista = Object.entries(equipamento.detalhes).map(([chave, valor]) => ({
        chave: chave,
        valor: valor
      }));
    }

    res.render('detalheEquipamento', {
      titulo: 'Detalhes do Equipamento',
      equipamento: equipamento,
      detalhesLista: detalhesLista
    });
  } catch (erro) {
    console.error('Erro ao consultar detalhes do equipamento:', erro);
    res.status(500).send('Erro ao consultar detalhes do equipamento.');
  }
};

// Formulário de alteração de quantidade (GET)
exports.alterar_quantidade_get = async function (req, res) {
  try {
    const equipamento = await Equipamento.findById(req.params.id);

    if (!equipamento) {
      return res.status(404).send('Equipamento não encontrado.');
    }

    res.render('alteraQuantidade', {
      titulo: 'Alterar Quantidade Disponível',
      equipamento: equipamento
    });
  } catch (erro) {
    console.error('Erro ao carregar formulário de alteração:', erro);
    res.status(500).send('Erro ao carregar formulário de alteração.');
  }
};

// Salva alteração de quantidade (POST) - atualiza apenas quantidade_disponivel
exports.alterar_quantidade_post = async function (req, res) {
  try {
    const id = req.params.id;
    const quantidade = Number(req.body.quantidade_disponivel);

    if (Number.isNaN(quantidade) || quantidade < 0) {
      return res.status(400).send('Quantidade inválida. Informe um número maior ou igual a 0.');
    }

    await Equipamento.findByIdAndUpdate(id, { quantidade_disponivel: quantidade });

    res.redirect('/equipamento/' + id);
  } catch (erro) {
    console.error('Erro ao alterar quantidade:', erro);
    res.status(500).send('Erro ao alterar quantidade disponível.');
  }
};

// Formulário de reserva (GET)
exports.reservar_get = async function (req, res) {
  try {
    // Consulta apenas campos necessários e o identificador
    const equipamento = await Equipamento.findById(req.params.id, 'nome categoria quantidade_disponivel');

    if (!equipamento) {
      return res.status(404).send('Equipamento não encontrado.');
    }

    // Espaços previamente cadastrados para seleção
    const espacos = await Espaco.findAll({ order: [['nome', 'ASC']] });

    res.render('realizaReserva', {
      titulo: 'Realizar Reserva',
      equipamento: equipamento,
      espacos: espacos,
      indisponivel: equipamento.quantidade_disponivel === 0
    });
  } catch (erro) {
    console.error('Erro ao carregar formulário de reserva:', erro);
    res.status(500).send('Erro ao carregar formulário de reserva.');
  }
};

// Cria reserva (POST)
exports.reservar_post = async function (req, res) {
  try {
    const equipamento = await Equipamento.findById(req.params.id, 'nome categoria quantidade_disponivel');

    if (!equipamento) {
      return res.status(404).send('Equipamento não encontrado.');
    }

    // Se indisponível, não cria reserva
    if (equipamento.quantidade_disponivel === 0) {
      return res.status(400).send('Equipamento indisponível para reserva.');
    }

    const data_uso = req.body.data_uso;
    const periodo = req.body.periodo;
    const quantidade = Number(req.body.quantidade);
    const espaco_id = req.body.espaco_id;

    // Validações básicas
    const periodosValidos = ['MANHA', 'TARDE', 'NOITE'];
    if (!data_uso || !periodosValidos.includes(periodo)) {
      return res.status(400).send('Dados inválidos. Verifique a data e o período.');
    }
    if (Number.isNaN(quantidade) || quantidade < 1 || quantidade > equipamento.quantidade_disponivel) {
      return res.status(400).send('Quantidade inválida. Deve ser entre 1 e a quantidade disponível.');
    }
    if (!espaco_id) {
      return res.status(400).send('Selecione um espaço.');
    }

    const espaco = await Espaco.findByPk(espaco_id);
    if (!espaco) {
      return res.status(400).send('Espaço selecionado não encontrado.');
    }

    // Localiza participante por dado conhecido (email do povoamento), sem ID fixo
    const participante = await Participante.findOne({ where: { email: 'ana.souza@email.com' } });
    if (!participante) {
      return res.status(400).send('Participante de referência não encontrado. Execute o povoamento primeiro.');
    }

    // Cria reserva com status inicial PENDENTE
    const reserva = await Reserva.create({
      data_uso: data_uso,
      periodo: periodo,
      quantidade: quantidade,
      status: 'PENDENTE',
      equipamento_mongodb_id: equipamento._id.toString(),
      participante_id: participante.id,
      espaco_id: espaco.id
    });

    // Tela de confirmação
    res.render('confirmacaoReserva', {
      titulo: 'Confirmação da Reserva',
      reserva: reserva,
      participante: participante,
      equipamento: equipamento,
      espaco: espaco
    });
  } catch (erro) {
    console.error('Erro ao criar reserva:', erro);
    res.status(500).send('Erro ao criar reserva.');
  }
};

// Dashboard de equipamentos (consultas com filtros no MongoDB)
exports.dashboard = async function (req, res) {
  try {
    const total = await Equipamento.countDocuments({});
    const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
    const baixaDisponibilidade = await Equipamento.countDocuments({ quantidade_disponivel: { $gt: 0, $lt: 3 } });
    const disponiveis3ouMais = await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } });

    const totalAudio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
    const totalVideo = await Equipamento.countDocuments({ categoria: 'VIDEO' });
    const totalInformatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });

    res.render('dashboard', {
      titulo: 'Dashboard de Equipamentos',
      total: total,
      indisponiveis: indisponiveis,
      baixaDisponibilidade: baixaDisponibilidade,
      disponiveis3ouMais: disponiveis3ouMais,
      totalAudio: totalAudio,
      totalVideo: totalVideo,
      totalInformatica: totalInformatica
    });
  } catch (erro) {
    console.error('Erro ao carregar dashboard:', erro);
    res.status(500).send('Erro ao carregar dashboard de equipamentos.');
  }
};
