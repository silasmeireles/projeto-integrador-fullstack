const API_URL = 'http://localhost:3001/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    const error = new Error(data?.mensagem || 'Não foi possível concluir a operação.');
    error.data = data;
    throw error;
  }
  return data;
}

export const api = {
  listarProdutos: () => request('/produtos'),
  criarProduto: (dados) => request('/produtos', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarProduto: (id, dados) => request(`/produtos/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
  excluirProduto: (id) => request(`/produtos/${id}`, { method: 'DELETE' }),
  listarFornecedores: () => request('/fornecedores'),
  criarFornecedor: (dados) => request('/fornecedores', { method: 'POST', body: JSON.stringify(dados) }),
  atualizarFornecedor: (id, dados) => request(`/fornecedores/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
  excluirFornecedor: (id) => request(`/fornecedores/${id}`, { method: 'DELETE' }),
  fornecedoresDoProduto: (id) => request(`/produtos/${id}/fornecedores`),
  associarFornecedor: (produtoId, fornecedorId) => request(`/produtos/${produtoId}/fornecedores`, {
    method: 'POST', body: JSON.stringify({ fornecedorId })
  }),
  desassociarFornecedor: (produtoId, fornecedorId) => request(`/produtos/${produtoId}/fornecedores/${fornecedorId}`, { method: 'DELETE' })
};
