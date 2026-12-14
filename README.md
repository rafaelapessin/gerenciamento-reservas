# Gerenciamento de Reservas

## 1. Nome da aplicação
Gerenciamento de Reservas de Equipamentos

## 2. Descrição do projeto
Aplicação web Fullstack desenvolvida com Node.js, Express, Bootstrap, Sequelize e Mongoose para gerenciamento de reservas de equipamentos de um Centro de Atividades.

A aplicação utiliza dois bancos de dados:
- **Relacional (MySQL/Sequelize):** armazena participantes, espaços e reservas (dados que exigem consistência e relacionamentos).
- **Não relacional (MongoDB/Mongoose):** armazena equipamentos (dados com estrutura flexível de detalhes e consultas por texto).

## 3. Objetivo
Permitir o cadastro/povoamento de dados, consulta de equipamentos, visualização de detalhes, alteração de quantidade disponível, realização de reservas e gerenciamento do status das reservas, além da exibição de um dashboard com contagens de equipamentos.

## 4. Tecnologias utilizadas
- **Linguagem:** JavaScript (Node.js)
- **Framework web:** Express (com express-generator / estrutura padrão)
- **Template engine:** Handlebars (hbs)
- **Estilização:** Bootstrap 5 (instalação offline em `public/`)
- **ORM relacional:** Sequelize
- **Driver MySQL:** mysql2
- **ODM não relacional:** Mongoose
- **Banco relacional:** MySQL (schema `reservas_equipamentos`)
- **Banco não relacional:** MongoDB (database `reservas_equipamentos`)

> Tecnologias e padrões utilizados conforme os materiais e videoaulas da disciplina (Node.js, Express, Bootstrap, Sequelize/MySQL, Mongoose/MongoDB).

## 5. Estrutura de diretórios
```text
gerenciamento-reservas/
├── app.js
├── bin/
│   └── www
├── package.json
├── README.md
├── model/
│   ├── conexaoSequelize.js      # Configuração da conexão com MySQL (Sequelize)
│   ├── conexaoMongoose.js       # Configuração da conexão com MongoDB (Mongoose)
│   ├── Participante.js          # Modelo relacional
│   ├── Espaco.js                # Modelo relacional
│   ├── Reserva.js               # Modelo relacional
│   ├── relacionamentos.js       # Relacionamentos Sequelize e sincronização
│   └── Equipamento.js           # Modelo não relacional (Mongoose)
├── controller/
│   ├── controllerIndex.js       # Tela principal e pesquisa
│   ├── controllerPovoamento.js  # Povoamento dos bancos
│   ├── controllerEquipamento.js # Detalhes, alteração, reserva e dashboard
│   └── controllerReserva.js     # Gerenciamento de reservas
├── routes/
│   ├── rotasIndex.js
│   ├── rotasPovoamento.js
│   ├── rotasEquipamento.js
│   └── rotasReserva.js
├── views/
│   ├── layout.hbs
│   ├── index.hbs
│   ├── detalheEquipamento.hbs
│   ├── alteraQuantidade.hbs
│   ├── realizaReserva.hbs
│   ├── confirmacaoReserva.hbs
│   ├── dashboard.hbs
│   ├── gerenciamentoReservas.hbs
│   └── error.hbs
└── public/
    ├── stylesheets/
    │   ├── style.css
    │   └── bootstrap/           # Bootstrap offline (CSS)
    └── javascripts/
        └── bootstrap/           # Bootstrap offline (JS)
```

## 6. Pré-requisitos
- Node.js e npm instalados
- MySQL em execução
- MongoDB em execução

### Configuração do banco relacional (MySQL)
Criar o schema e o usuário conforme a especificação:

```sql
CREATE DATABASE IF NOT EXISTS reservas_equipamentos;
CREATE USER IF NOT EXISTS 'fullstack'@'localhost' IDENTIFIED BY 'senha_fullstack';
GRANT ALL PRIVILEGES ON reservas_equipamentos.* TO 'fullstack'@'localhost';
FLUSH PRIVILEGES;
```

### Configuração do banco não relacional (MongoDB)
Não é necessário criar o banco manualmente. O MongoDB cria o database `reservas_equipamentos` automaticamente no primeiro uso (conexão configurada em `model/conexaoMongoose.js`).

## 7. Instruções de instalação
No diretório raiz do projeto:

```bash
npm install
```

## 8. Instruções para executar a aplicação
No diretório raiz do projeto:

```bash
npm start
```

Acesse no navegador:

```text
http://localhost:3000
```

## 9. Funcionalidades implementadas
- **Povoamento dos bancos de dados:** rota/menu para inserir 3 participantes, 3 espaços, 10 equipamentos e 3 reservas de exemplo; após o povoamento redireciona para a tela principal.
- **Tela principal:** exibe cards Bootstrap com nome, categoria e quantidade disponível dos equipamentos (ordenados por nome, limite de 6), com botões para detalhes e reserva; exibe mensagem quando não há equipamentos.
- **Pesquisa:** formulário no menu para pesquisar equipamentos pelo nome usando índice de texto do Mongoose; termo vazio retorna à listagem principal; resultado mostra o termo pesquisado.
- **Detalhes do equipamento:** exibe nome, categoria, quantidade disponível e todos os pares chave/valor de `detalhes`.
- **Alteração de quantidade disponível:** permite alterar apenas `quantidade_disponivel` no MongoDB (mínimo 0) e redireciona para os detalhes.
- **Realização de reserva:** exibe dados do equipamento; se quantidade for 0 informa indisponibilidade; se houver disponibilidade, permite informar data de uso, período, quantidade e espaço. Cria reserva com status `PENDENTE`, associada ao espaço selecionado, ao equipamento e a um participante localizado por e-mail conhecido (simulação de usuário autenticado).
- **Confirmação da reserva:** exibe participante, equipamento, espaço, data de uso, período, quantidade e status.
- **Dashboard de equipamentos:** exibe total, indisponíveis, baixa disponibilidade (1 a 2), disponíveis (>= 3) e contagens por categoria (AUDIO, VIDEO, INFORMATICA), calculadas por consultas no MongoDB.
- **Gerenciamento de reservas:** lista reservas (PENDENTE/CONFIRMADA/CANCELADA) ordenadas pela data de criação (mais recente primeiro), com dados da reserva, participante, espaço e equipamento (consultado no MongoDB pelo ID armazenado). Permite alterar status (PENDENTE/CONFIRMADA/CANCELADA) e mostra quantidade de reservas por espaço (incluindo espaços sem reservas).

## 10. Orientações de utilização
1. Inicie o MySQL e o MongoDB.
2. Execute `npm install` e depois `npm start`.
3. Acesse `http://localhost:3000`.
4. Clique em **Povoamento** no menu para carregar os dados iniciais (executar uma vez, com bancos vazios).
5. Na tela principal, consulte os cards, pesquise equipamentos pelo nome, veja detalhes ou realize reservas.
6. Na tela de detalhes, é possível alterar a quantidade disponível ou reservar o equipamento.
7. Em **Dashboard de Equipamentos**, visualize as contagens.
8. Em **Gerenciamento de Reservas**, visualize as reservas e altere o status.

## 11. Instruções para executar os testes
Não há suíte automatizada de testes configurada (não exigida nos materiais). A validação pode ser feita manualmente:

```bash
# Verificação de sintaxe dos arquivos JavaScript
for f in app.js bin/www model/*.js controller/*.js routes/*.js; do node -c "$f"; done

# Execução da aplicação
npm start
```

Teste manual recomendado:
- Acessar `/` e confirmar a tela principal.
- Executar `/povoamento` e confirmar redirecionamento para `/`.
- Pesquisar por um nome de equipamento (ex.: `Projetor`).
- Abrir detalhes, alterar quantidade e confirmar atualização.
- Realizar uma reserva e verificar a tela de confirmação.
- Abrir dashboard e conferir contagens.
- Abrir gerenciamento de reservas, alterar status e conferir atualização.

## 12. Observações importantes
- As conexões usam exatamente os parâmetros definidos na especificação:
  - MySQL: schema `reservas_equipamentos`, usuário `fullstack`, senha `senha_fullstack`.
  - MongoDB: database `reservas_equipamentos`.
- O campo `equipamento_mongodb_id` da reserva armazena o `_id` do equipamento do MongoDB convertido para texto.
- A criação/confirmação/cancelamento de reserva **não altera** `quantidade_disponivel` do equipamento.
- Não há autenticação de usuário; a reserva é associada a um participante previamente cadastrado localizado por e-mail conhecido (`ana.souza@email.com`, criado no povoamento).
- O Bootstrap é incluído de forma offline em `public/stylesheets/bootstrap` e `public/javascripts/bootstrap`.
