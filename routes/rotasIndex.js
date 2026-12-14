var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex');

router.get('/', controllerIndex.tela_principal);
router.get('/pesquisa', controllerIndex.pesquisa);

module.exports = router;
