# FACULDADE GRAN
## Projeto Disciplina Projeto Integrador

Projeto de controle de estoque desenvolvido conforme o enunciado do Projeto Integrador Full Stack.

## Tecnologias
- Backend: Node.js + Express
- Banco de dados: SQLite (`better-sqlite3`)
- Frontend: React.js (estrutura compatível com Create React App)
- Testes das rotas: Insomnia ou Postman

## Estrutura
```text
projeto-integrador-fullstack/
├── backend/
│   ├── src/
│   │   ├── config/database.js
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── app.js
│   ├── database/schema.sql
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## 1. Requisitos
O sistema implementa:
1. Cadastro, consulta, atualização e exclusão de produtos.
2. Cadastro, consulta, atualização e exclusão de fornecedores.
3. Associação e desassociação entre produtos e fornecedores.
4. Relação muitos-para-muitos entre produtos e fornecedores.
5. Validação de campos obrigatórios e prevenção de CNPJ/código de barras duplicados.

## 2. Executar o Backend
Requisitos: Node.js LTS instalado.

No terminal:
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
No Windows, se `cp` não funcionar, crie `.env` copiando o conteúdo de `.env.example`.

Servidor: `http://localhost:3001`

O banco SQLite é criado automaticamente em `backend/database/estoque.db`, e as tabelas são inicializadas na primeira execução.

## 3. Executar o Frontend
Em outro terminal:
```bash
cd frontend
npm install
npm start
```
Aplicação: `http://localhost:3000`

O frontend consome a API do backend em `http://localhost:3001/api`.

## 4. Rotas da API
### Fornecedores
| Método | Rota | Finalidade |
|---|---|---|
| POST | `/api/fornecedores` | Cadastrar fornecedor |
| GET | `/api/fornecedores` | Listar fornecedores |
| GET | `/api/fornecedores/:id` | Consultar fornecedor |
| PUT | `/api/fornecedores/:id` | Atualizar fornecedor |
| DELETE | `/api/fornecedores/:id` | Excluir fornecedor |

Campos: `nomeEmpresa`, `cnpj`, `endereco`, `telefone`, `email`, `contatoPrincipal`.

### Produtos
| Método | Rota | Finalidade |
|---|---|---|
| POST | `/api/produtos` | Cadastrar produto |
| GET | `/api/produtos` | Listar produtos |
| GET | `/api/produtos/:id` | Consultar produto |
| PUT | `/api/produtos/:id` | Atualizar produto |
| DELETE | `/api/produtos/:id` | Excluir produto |

Campos: `nome`, `codigoBarras`, `descricao`, `quantidadeEstoque`, `categoria`, `outraCategoria`, `dataValidade`, `imagem`.

### Associação Produto/Fornecedor
| Método | Rota | Finalidade |
|---|---|---|
| POST | `/api/produtos/:produtoId/fornecedores` | Associar fornecedor (JSON: `{ "fornecedorId": 1 }`) |
| GET | `/api/produtos/:produtoId/fornecedores` | Listar fornecedores associados |
| DELETE | `/api/produtos/:produtoId/fornecedores/:fornecedorId` | Desassociar fornecedor |
| GET | `/api/fornecedores/:fornecedorId/produtos` | Consultar produtos de um fornecedor |

## 5. Testes no Insomnia
Base URL: `http://localhost:3001/api`

### Cadastrar fornecedor
`POST /fornecedores`
```json
{
  "nomeEmpresa": "Fornecedor Exemplo Ltda.",
  "cnpj": "12.345.678/0001-90",
  "endereco": "Rua Exemplo, 100 - Centro",
  "telefone": "(61) 3333-4444",
  "email": "contato@exemplo.com",
  "contatoPrincipal": "Maria Silva"
}
```

### Cadastrar produto
`POST /produtos`
```json
{
  "nome": "Mouse sem fio",
  "codigoBarras": "7891234567890",
  "descricao": "Mouse óptico sem fio",
  "quantidadeEstoque": 15,
  "categoria": "Eletrônicos"
}
```

### Associar fornecedor ao produto
`POST /produtos/1/fornecedores`
```json
{ "fornecedorId": 1 }
```

### Respostas esperadas
- Cadastro válido: HTTP 201 e mensagem de sucesso.
- CNPJ duplicado: HTTP 409 e `Fornecedor com esse CNPJ já está cadastrado!`
- Código de barras duplicado: HTTP 409 e `Produto com este código de barras já está cadastrado!`
- Dados inválidos: HTTP 400 com erros dos campos.
- Associação repetida: HTTP 409 e `Fornecedor já está associado a este produto!`
- Associação válida: HTTP 201 e `Fornecedor associado com sucesso ao produto!`
- Desassociação válida: HTTP 200 e `Fornecedor desassociado com sucesso!`

## 6. GitHub
Na pasta raiz do projeto:
```bash
git init
git add .
git commit -m "Projeto Integrador Full Stack - controle de estoque"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```
Crie o repositório no GitHub e substitua `URL_DO_SEU_REPOSITORIO` pela URL fornecida pelo GitHub.

## Observações sobre o enunciado
- O protótipo descreve data de validade e imagem como campos opcionais.
- O código de barras e a quantidade em estoque aparecem no protótipo sem a indicação explícita de obrigatoriedade; o sistema trata código de barras como identificador único quando informado e quantidade como zero quando não informada.
- O enunciado cita preço na descrição geral do controller, mas não inclui campo de preço no protótipo de cadastro. Para manter o protótipo fiel, não foi criado campo de preço.
- O backend usa Express para organizar rotas e controllers. O Node.js é a plataforma solicitada; o uso de Express é uma implementação do backend.
