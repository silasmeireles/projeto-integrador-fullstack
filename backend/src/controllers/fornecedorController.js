const db = require('../config/database');

function validarFornecedor(dados) {
  const campos = ['nomeEmpresa', 'cnpj', 'endereco', 'telefone', 'email', 'contatoPrincipal'];
  const erros = {};
  for (const campo of campos) {
    if (!dados[campo] || !String(dados[campo]).trim()) erros[campo] = 'Este campo é obrigatório.';
  }
  if (dados.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) erros.email = 'Informe um e-mail válido.';
  const cnpj = String(dados.cnpj || '').replace(/\D/g, '');
  if (dados.cnpj && cnpj.length !== 14) erros.cnpj = 'Informe um CNPJ com 14 números.';
  return erros;
}

exports.listar = (req, res) => {
  res.json(db.prepare('SELECT * FROM fornecedores ORDER BY nomeEmpresa').all());
};

exports.buscarPorId = (req, res) => {
  const item = db.prepare('SELECT * FROM fornecedores WHERE id = ?').get(req.params.id);
  if (!item) return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
  res.json(item);
};

exports.criar = (req, res) => {
  const erros = validarFornecedor(req.body);
  if (Object.keys(erros).length) return res.status(400).json({ mensagem: 'Verifique os campos informados.', erros });
  const cnpj = String(req.body.cnpj).replace(/\D/g, '');
  const existente = db.prepare('SELECT id FROM fornecedores WHERE cnpj = ?').get(cnpj);
  if (existente) return res.status(409).json({ mensagem: 'Fornecedor com esse CNPJ já está cadastrado!' });
  try {
    const result = db.prepare(`INSERT INTO fornecedores
      (nomeEmpresa, cnpj, endereco, telefone, email, contatoPrincipal)
      VALUES (?, ?, ?, ?, ?, ?)`).run(
      req.body.nomeEmpresa.trim(), cnpj, req.body.endereco.trim(),
      req.body.telefone.trim(), req.body.email.trim(), req.body.contatoPrincipal.trim()
    );
    res.status(201).json({ mensagem: 'Fornecedor cadastrado com sucesso!', id: result.lastInsertRowid });
  } catch (e) {
    res.status(500).json({ mensagem: 'Erro ao cadastrar fornecedor.' });
  }
};

exports.atualizar = (req, res) => {
  const erros = validarFornecedor(req.body);
  if (Object.keys(erros).length) return res.status(400).json({ mensagem: 'Verifique os campos informados.', erros });
  const id = req.params.id;
  const atual = db.prepare('SELECT id FROM fornecedores WHERE id = ?').get(id);
  if (!atual) return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
  const cnpj = String(req.body.cnpj).replace(/\D/g, '');
  const duplicado = db.prepare('SELECT id FROM fornecedores WHERE cnpj = ? AND id <> ?').get(cnpj, id);
  if (duplicado) return res.status(409).json({ mensagem: 'Fornecedor com esse CNPJ já está cadastrado!' });
  db.prepare(`UPDATE fornecedores SET nomeEmpresa=?, cnpj=?, endereco=?, telefone=?, email=?, contatoPrincipal=? WHERE id=?`)
    .run(req.body.nomeEmpresa.trim(), cnpj, req.body.endereco.trim(), req.body.telefone.trim(),
      req.body.email.trim(), req.body.contatoPrincipal.trim(), id);
  res.json({ mensagem: 'Fornecedor atualizado com sucesso!' });
};

exports.excluir = (req, res) => {
  const result = db.prepare('DELETE FROM fornecedores WHERE id = ?').run(req.params.id);
  if (!result.changes) return res.status(404).json({ mensagem: 'Fornecedor não encontrado.' });
  res.json({ mensagem: 'Fornecedor excluído com sucesso!' });
};
