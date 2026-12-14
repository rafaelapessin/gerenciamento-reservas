const { Participante, Espaco, Reserva } = require('../model/relacionamentos');
const Equipamento = require('../model/Equipamento');

exports.povoar = async function (req, res) {
  try {
    // 1) Participantes (3)
    const participantes = await Participante.bulkCreate([
      { nome: 'Ana Souza', email: 'ana.souza@email.com', telefone: '(32) 99911-2233' },
      { nome: 'Bruno Lima', email: 'bruno.lima@email.com', telefone: '(32) 98822-3344' },
      { nome: 'Carla Mendes', email: 'carla.mendes@email.com', telefone: '(32) 97733-4455' }
    ]);

    // 2) Espaços (3)
    const espacos = await Espaco.bulkCreate([
      { nome: 'Auditório Central', localizacao: 'Bloco A - Térreo', capacidade_pessoas: 100 },
      { nome: 'Sala de Reuniões 1', localizacao: 'Bloco B - 2º andar', capacidade_pessoas: 12 },
      { nome: 'Laboratório de Informática', localizacao: 'Bloco C - 1º andar', capacidade_pessoas: 30 }
    ]);

    // 3) Equipamentos (10) - categorias AUDIO, VIDEO, INFORMATICA
    // Cada um com pelo menos 2 detalhes. Quantidades: incluir 0, entre 1 e 2, e >= 3.
    const equipamentos = await Equipamento.create([
      {
        nome: 'Microfone Sem Fio',
        categoria: 'AUDIO',
        quantidade_disponivel: 5,
        detalhes: { marca: 'Shure', tipo: 'Dinâmico', alcance_metros: 30 }
      },
      {
        nome: 'Caixa de Som Amplificada',
        categoria: 'AUDIO',
        quantidade_disponivel: 2,
        detalhes: { potencia_watts: 200, voltagem: '110/220V', peso_kg: 12 }
      },
      {
        nome: 'Mesa de Som Digital',
        categoria: 'AUDIO',
        quantidade_disponivel: 0,
        detalhes: { canais: 16, marca: 'Yamaha', conexao: 'USB' }
      },
      {
        nome: 'Projetor Multimídia',
        categoria: 'VIDEO',
        quantidade_disponivel: 4,
        detalhes: { lumens: 3500, resolucao: 'Full HD', entradas: 'HDMI/VGA' }
      },
      {
        nome: 'Tela de Projeção',
        categoria: 'VIDEO',
        quantidade_disponivel: 1,
        detalhes: { polegadas: 100, formato: '16:9', material: 'Matte White' }
      },
      {
        nome: 'Câmera de Vídeo',
        categoria: 'VIDEO',
        quantidade_disponivel: 0,
        detalhes: { resolucao: '4K', marca: 'Sony', zoom_optico: '20x' }
      },
      {
        nome: 'Notebook',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 8,
        detalhes: { processador: 'Intel Core i5', memoria_gb: 16, armazenamento_gb: 512 }
      },
      {
        nome: 'Tablet',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 2,
        detalhes: { tela_polegadas: 10, sistema: 'Android', armazenamento_gb: 64 }
      },
      {
        nome: 'Adaptador HDMI',
        categoria: 'INFORMATICA',
        quantidade_disponivel: 0,
        detalhes: { tipo: 'USB-C para HDMI', versao: '2.0', marca: 'UGreen' }
      },
      {
        nome: 'Fone de Ouvido',
        categoria: 'AUDIO',
        quantidade_disponivel: 6,
        detalhes: { tipo: 'Over-ear', conexao: 'P2/Bluetooth', marca: 'JBL' }
      }
    ]);

    // 4) Reservas (3) - uma em cada espaço, um equipamento por reserva
    // Status: PENDENTE, CONFIRMADA, CANCELADA
    // Associar a participante e ao _id do equipamento efetivamente criado
    await Reserva.bulkCreate([
      {
        data_uso: '2026-06-10',
        periodo: 'MANHA',
        quantidade: 1,
        status: 'PENDENTE',
        equipamento_mongodb_id: equipamentos[0]._id.toString(),
        participante_id: participantes[0].id,
        espaco_id: espacos[0].id
      },
      {
        data_uso: '2026-06-11',
        periodo: 'TARDE',
        quantidade: 2,
        status: 'CONFIRMADA',
        equipamento_mongodb_id: equipamentos[3]._id.toString(),
        participante_id: participantes[1].id,
        espaco_id: espacos[1].id
      },
      {
        data_uso: '2026-06-12',
        periodo: 'NOITE',
        quantidade: 1,
        status: 'CANCELADA',
        equipamento_mongodb_id: equipamentos[6]._id.toString(),
        participante_id: participantes[2].id,
        espaco_id: espacos[2].id
      }
    ]);

    // Após o povoamento, redirecionar para a tela principal
    res.redirect('/');
  } catch (erro) {
    console.error('Erro ao povoar bancos de dados:', erro);
    res.status(500).send('Erro ao povoar os bancos de dados: ' + erro.message);
  }
};
