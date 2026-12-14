var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var hbs = require('hbs');

var rotasIndex = require('./routes/rotasIndex');
var rotasPovoamento = require('./routes/rotasPovoamento');
var rotasEquipamento = require('./routes/rotasEquipamento');
var rotasReserva = require('./routes/rotasReserva');

// Inicializa conexões e modelos dos bancos de dados
require('./model/conexaoMongoose');
require('./model/relacionamentos');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// Helper para formatar datas no padrão pt-BR
hbs.registerHelper('formatarData', function (data) {
  if (!data) return '';
  // Trata strings no formato YYYY-MM-DD (DATEONLY) sem deslocamento de fuso
  if (typeof data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data)) {
    const partes = data.split('-');
    return partes[2] + '/' + partes[1] + '/' + partes[0];
  }
  const d = new Date(data);
  if (isNaN(d.getTime())) return data;
  return d.toLocaleDateString('pt-BR');
});

// Helper para comparar valores no handlebars
hbs.registerHelper('eq', function (a, b) {
  return String(a) === String(b);
});

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', rotasIndex);
app.use('/povoamento', rotasPovoamento);
app.use('/equipamento', rotasEquipamento);
app.use('/reserva', rotasReserva);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
