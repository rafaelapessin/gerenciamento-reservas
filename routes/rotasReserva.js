var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva');

router.get('/gerenciar', controllerReserva.gerenciar);
router.post('/:id/status', controllerReserva.alterar_status);

module.exports = router;
