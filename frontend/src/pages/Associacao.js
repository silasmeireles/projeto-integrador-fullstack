import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Feedback from '../components/Feedback';

export default function Associacao() {
  const [produtos, setProdutos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [produtoId, setProdutoId] = useState('');
  const [fornecedorId, setFornecedorId] = useState('');
  const [associados, setAssociados] = useState([]);
  const [produto, setProduto] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState(false);

  useEffect(() => {
    api.listarProdutos().then(setProdutos).catch(e => { setMensagem(e.message); setErro(true); });
    api.listarFornecedores().then(setFornecedores).catch(e => { setMensagem(e.message); setErro(true); });
  }, []);

  async function carregarAssociados(id) {
    if (!id) { setProduto(null); setAssociados([]); return; }
    try {
      const p = produtos.find(item => String(item.id) === String(id));
      setProduto(p || null);
      setAssociados(await api.fornecedoresDoProduto(id));
    } catch (e) { setMensagem(e.message); setErro(true); }
  }

  async function associar(e) {
    e.preventDefault(); setMensagem('');
    try {
      const r = await api.associarFornecedor(produtoId, fornecedorId);
      setMensagem(r.mensagem); setErro(false); setFornecedorId(''); await carregarAssociados(produtoId);
    } catch (e) { setMensagem(e.message); setErro(true); }
  }

  async function desassociar(id) {
    try {
      const r = await api.desassociarFornecedor(produtoId, id);
      setMensagem(r.mensagem); setErro(false); await carregarAssociados(produtoId);
    } catch (e) { setMensagem(e.message); setErro(true); }
  }

  return <section>
    <h2>Associação de Fornecedor a Produto</h2>
    <Feedback mensagem={mensagem} erro={erro} />
    <label className="seletor">Produto
      <select value={produtoId} onChange={e => { setProdutoId(e.target.value); carregarAssociados(e.target.value); }}>
        <option value="">Selecione um produto</option>{produtos.map(p => <option value={p.id} key={p.id}>{p.nome}</option>)}
      </select>
    </label>
    {produto && <div className="detalhes">
      <h3>Detalhes do Produto</h3>
      <p><strong>Nome do Produto:</strong> {produto.nome}</p>
      <p><strong>Código de Barras:</strong> {produto.codigoBarras || '—'}</p>
      <p><strong>Descrição:</strong> {produto.descricao}</p>
      {produto.imagem && <img className="miniatura" src={produto.imagem} alt={`Imagem de ${produto.nome}`} />}
    </div>}
    <form className="linha-associacao" onSubmit={associar}>
      <label>Seleção de Fornecedor
        <select value={fornecedorId} onChange={e => setFornecedorId(e.target.value)} required>
          <option value="">Selecione um fornecedor</option>{fornecedores.map(f => <option value={f.id} key={f.id}>{f.nomeEmpresa} — {f.cnpj}</option>)}
        </select>
      </label>
      <button type="submit" disabled={!produtoId}>Associar Fornecedor</button>
    </form>
    <h3>Fornecedores Associados</h3>
    <div className="tabela"><table><thead><tr><th>Nome do Fornecedor</th><th>CNPJ</th><th>Ação</th></tr></thead>
      <tbody>{associados.map(f => <tr key={f.id}><td>{f.nomeEmpresa}</td><td>{f.cnpj}</td><td><button className="perigo" onClick={() => desassociar(f.id)}>Desassociar</button></td></tr>)}
      {associados.length === 0 && <tr><td colSpan="3">Nenhum fornecedor associado.</td></tr>}</tbody>
    </table></div>
  </section>;
}
