const Equipamento = require('../model/Equipamento');

// Tela principal: lista até 6 equipamentos ordenados por nome (crescente)
exports.tela_principal = async function (req, res) {
  try {
    const equipamentos = await Equipamento.find({}, 'nome categoria quantidade_disponivel')
      .sort({ nome: 1 })
      .limit(6);

    res.render('index', {
      titulo: 'Equipamentos',
      equipamentos: equipamentos,
      termo: null
    });
  } catch (erro) {
    console.error('Erro ao carregar tela principal:', erro);
    res.render('index', {
      titulo: 'Equipamentos',
      equipamentos: [],
      termo: null,
      mensagemErro: 'Erro ao carregar os equipamentos.'
    });
  }
};

// Pesquisa por nome usando índice de texto do Mongoose
exports.pesquisa = async function (req, res) {
  try {
    const termo = (req.query.termo || '').trim();

    // Se o termo estiver vazio, retornar à listagem principal
    if (!termo) {
      return res.redirect('/');
    }

    const equipamentos = await Equipamento.find(
      { $text: { $search: termo } },
      'nome categoria quantidade_disponivel'
    )
      .sort({ nome: 1 })
      .limit(6);

    res.render('index', {
      titulo: 'Pesquisa: ' + termo,
      equipamentos: equipamentos,
      termo: termo
    });
  } catch (erro) {
    console.error('Erro na pesquisa:', erro);
    res.render('index', {
      titulo: 'Pesquisa',
      equipamentos: [],
      termo: req.query.termo || '',
      mensagemErro: 'Erro ao realizar a pesquisa.'
    });
  }
};
