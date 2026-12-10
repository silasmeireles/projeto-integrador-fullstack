const db = require('../config/database');

function validarProduto(dados) {
  const erros = {};
  for (const campo of ['nome', 'descricao', 'categoria']) {
    if (!dados[campo] || !String(dados[campo]).trim()) erros[campo] = 'Este campo é obrigatório.';
  }
  if (dados.quantidadeEstoque !== undefined &&
      (!Number.isInteger(Number(dados.quantidadeEstoque)) || Number(dados.quantidadeEstoque) < 0)) {
    erros.quantidadeEstoque = 'Informe uma quantidade inteira igual ou maior que zero.';
  }
  if (dados.dataValidade && Number.isNaN(Date.parse(dados.dataValidade))) erros.dataValidade = 'Informe uma data válida.';
  if (dados.categoria === 'Outro' && !String(dados.outraCategoria || '').trim()) {
    erros.outraCategoria = 'Informe a categoria.';
  }
  return erros;
}

exports.listar = (req, res) => {
  res.json(db.prepare('SELECT * FROM produtos ORDER BY nome').all());
};

exports.buscarPorId = (req, res) => {
  const item = db.prepare('SELECT * FROM produtos WHERE id = ?').get(req.params.id);
  if (!item) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  res.json(item);
};

exports.criar = (req, res) => {
  const erros = validarProduto(req.body);
  if (Object.keys(erros).length) return res.status(400).json({ mensagem: 'Verifique os campos informados.', erros });
  const codigo = req.body.codigoBarras ? String(req.body.codigoBarras).trim() : null;
  if (codigo && db.prepare('SELECT id FROM produtos WHERE codigoBarras = ?').get(codigo)) {
    return res.status(409).json({ mensagem: 'Produto com este código de barras já está cadastrado!' });
  }
  try {
    const result = db.prepare(`INSERT INTO produtos
      (nome, codigoBarras, descricao, quantidadeEstoque, categoria, outraCategoria, dataValidade, imagem)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
      req.body.nome.trim(), codigo, req.body.descricao.trim(),
      req.body.quantidadeEstoque === undefined ? 0 : Number(req.body.quantidadeEstoque),
      req.body.categoria, req.body.outraCategoria || null, req.body.dataValidade || null, req.body.imagem || null
    );
    res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', id: result.lastInsertRowid });
  } catch (e) {
    res.status(500).json({ mensagem: 'Erro ao cadastrar produto.' });
  }
};

exports.atualizar = (req, res) => {
  const erros = validarProduto(req.body);
  if (Object.keys(erros).length) return res.status(400).json({ mensagem: 'Verifique os campos informados.', erros });
  const id = req.params.id;
  if (!db.prepare('SELECT id FROM produtos WHERE id = ?').get(id)) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  const codigo = req.body.codigoBarras ? String(req.body.codigoBarras).trim() : null;
  if (codigo && db.prepare('SELECT id FROM produtos WHERE codigoBarras = ? AND id <> ?').get(codigo, id)) {
    return res.status(409).json({ mensagem: 'Produto com este código de barras já está cadastrado!' });
  }
  db.prepare(`UPDATE produtos SET nome=?, codigoBarras=?, descricao=?, quantidadeEstoque=?, categoria=?,
    outraCategoria=?, dataValidade=?, imagem=? WHERE id=?`).run(
    req.body.nome.trim(), codigo, req.body.descricao.trim(),
    req.body.quantidadeEstoque === undefined ? 0 : Number(req.body.quantidadeEstoque),
    req.body.categoria, req.body.outraCategoria || null, req.body.dataValidade || null, req.body.imagem || null, id
  );
  res.json({ mensagem: 'Produto atualizado com sucesso!' });
};

exports.excluir = (req, res) => {
  const result = db.prepare('DELETE FROM produtos WHERE id = ?').run(req.params.id);
  if (!result.changes) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  res.json({ mensagem: 'Produto excluído com sucesso!' });
};
