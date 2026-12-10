const router = require('express').Router();
const controller = require('../controllers/associacaoController');
router.get('/fornecedores/:fornecedorId/produtos', controller.listarProdutosDoFornecedor);
module.exports = router;
