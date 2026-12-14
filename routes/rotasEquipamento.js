var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento');

router.get('/dashboard', controllerEquipamento.dashboard);
router.get('/:id', controllerEquipamento.detalhe);
router.get('/:id/alterar', controllerEquipamento.alterar_quantidade_get);
router.post('/:id/alterar', controllerEquipamento.alterar_quantidade_post);
router.get('/:id/reservar', controllerEquipamento.reservar_get);
router.post('/:id/reservar', controllerEquipamento.reservar_post);

module.exports = router;
