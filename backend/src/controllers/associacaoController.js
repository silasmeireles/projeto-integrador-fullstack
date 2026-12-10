const db = require('../config/database');

exports.listarFornecedoresDoProduto = (req, res) => {
  const produto = db.prepare('SELECT id FROM produtos WHERE id = ?').get(req.params.produtoId);
  if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  const itens = db.prepare(`SELECT f.id, f.nomeEmpresa, f.cnpj
    FROM fornecedores f INNER JOIN produto_fornecedor pf ON pf.fornecedorId = f.id
    WHERE pf.produtoId = ? ORDER BY f.nomeEmpresa`).all(req.params.produtoId);
  res.json(itens);
};

exports.associar = (req, res) => {
  const { produtoId } = req.params;
  const { fornecedorId } = req.body;
  if (!fornecedorId) return res.status(400).json({ mensagem: 'Selecione um fornecedor.' });
  if (!db.prepare('SELECT id FROM produtos WHERE id = ?').get(produtoId)) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  if (!db.prepare('SELECT id FROM fornecedores WHERE id = ?').get(fornecedorId)) return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
  const existente = db.prepare('SELECT 1 FROM produto_fornecedor WHERE produtoId = ? AND fornecedorId = ?').get(produtoId, fornecedorId);
  if (existente) return res.status(409).json({ mensagem: 'Fornecedor já está associado a este produto!' });
  db.prepare('INSERT INTO produto_fornecedor (produtoId, fornecedorId) VALUES (?, ?)').run(produtoId, fornecedorId);
  res.status(201).json({ mensagem: 'Fornecedor associado com sucesso ao produto!' });
};

exports.desassociar = (req, res) => {
  const result = db.prepare('DELETE FROM produto_fornecedor WHERE produtoId = ? AND fornecedorId = ?')
    .run(req.params.produtoId, req.params.fornecedorId);
  if (!result.changes) return res.status(404).json({ mensagem: 'Associação não encontrada.' });
  res.json({ mensagem: 'Fornecedor desassociado com sucesso!' });
};

exports.listarProdutosDoFornecedor = (req, res) => {
  const fornecedor = db.prepare('SELECT id FROM fornecedores WHERE id = ?').get(req.params.fornecedorId);
  if (!fornecedor) return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
  const itens = db.prepare(`SELECT p.* FROM produtos p
    INNER JOIN produto_fornecedor pf ON pf.produtoId = p.id
    WHERE pf.fornecedorId = ? ORDER BY p.nome`).all(req.params.fornecedorId);
  res.json(itens);
};
