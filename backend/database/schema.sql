CREATE TABLE IF NOT EXISTS fornecedores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nomeEmpresa TEXT NOT NULL,
  cnpj TEXT NOT NULL UNIQUE,
  endereco TEXT NOT NULL,
  telefone TEXT NOT NULL,
  email TEXT NOT NULL,
  contatoPrincipal TEXT NOT NULL,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS produtos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  codigoBarras TEXT UNIQUE,
  descricao TEXT NOT NULL,
  quantidadeEstoque INTEGER NOT NULL DEFAULT 0 CHECK (quantidadeEstoque >= 0),
  categoria TEXT NOT NULL,
  outraCategoria TEXT,
  dataValidade TEXT,
  imagem TEXT,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS produto_fornecedor (
  produtoId INTEGER NOT NULL,
  fornecedorId INTEGER NOT NULL,
  PRIMARY KEY (produtoId, fornecedorId),
  FOREIGN KEY (produtoId) REFERENCES produtos(id) ON DELETE CASCADE,
  FOREIGN KEY (fornecedorId) REFERENCES fornecedores(id) ON DELETE CASCADE
);
