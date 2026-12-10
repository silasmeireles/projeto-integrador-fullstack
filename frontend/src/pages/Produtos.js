import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Feedback from '../components/Feedback';

const inicial = { nome:'', codigoBarras:'', descricao:'', quantidadeEstoque:0, categoria:'', outraCategoria:'', dataValidade:'', imagem:'' };
export default function Produtos() {
  const [form, setForm] = useState(inicial);
  const [lista, setLista] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState(false);
  const [editandoId, setEditandoId] = useState(null);

  async function carregar() {
    try { setLista(await api.listarProdutos()); }
    catch (e) { setMensagem(e.message); setErro(true); }
  }
  useEffect(() => { carregar(); }, []);
  function alterar(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function cadastrar(e) {
    e.preventDefault(); setMensagem('');
    try {
      const dados = { ...form, quantidadeEstoque: Number(form.quantidadeEstoque) };
      const r = editandoId ? await api.atualizarProduto(editandoId, dados) : await api.criarProduto(dados);
      setMensagem(r.mensagem); setErro(false); setForm(inicial); setEditandoId(null); carregar();
    } catch (e) {
      const detalhes = e.data?.erros ? Object.values(e.data.erros).join(' ') : '';
      setMensagem(`${e.message} ${detalhes}`); setErro(true);
    }
  }

  function editar(p) {
    setEditandoId(p.id);
    setForm({
      nome:p.nome, codigoBarras:p.codigoBarras || '', descricao:p.descricao,
      quantidadeEstoque:p.quantidadeEstoque, categoria:p.categoria,
      outraCategoria:p.outraCategoria || '', dataValidade:p.dataValidade || '', imagem:p.imagem || ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function excluir(id) {
    if (!window.confirm('Deseja excluir este produto?')) return;
    try { const r = await api.excluirProduto(id); setMensagem(r.mensagem); setErro(false); carregar(); }
    catch (e) { setMensagem(e.message); setErro(true); }
  }

  return <section>
    <h2>Cadastro de Produto</h2>
    <Feedback mensagem={mensagem} erro={erro} />
    <form className="formulario" onSubmit={cadastrar}>
      <label>Nome do Produto *<input name="nome" value={form.nome} onChange={alterar} placeholder="Insira o nome do produto" required /></label>
      <label>Código de Barras<input name="codigoBarras" value={form.codigoBarras} onChange={alterar} placeholder="Insira o código de barras" /></label>
      <label className="largura-total">Descrição *<textarea name="descricao" value={form.descricao} onChange={alterar} placeholder="Descreva brevemente o produto" required /></label>
      <label>Quantidade em Estoque<input type="number" min="0" step="1" name="quantidadeEstoque" value={form.quantidadeEstoque} onChange={alterar} placeholder="Quantidade disponível" /></label>
      <label>Categoria *<select name="categoria" value={form.categoria} onChange={alterar} required>
        <option value="">Selecione uma categoria</option><option>Eletrônicos</option><option>Alimentos</option><option>Vestuário</option><option>Outro</option>
      </select></label>
      {form.categoria === 'Outro' && <label>Especifique a categoria *<input name="outraCategoria" value={form.outraCategoria} onChange={alterar} required /></label>}
      <label>Data de Validade (se aplicável)<input type="date" name="dataValidade" value={form.dataValidade} onChange={alterar} /></label>
      <label className="largura-total">Imagem do Produto (se aplicável)<input type="file" accept="image/*" onChange={e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setForm(prev => ({ ...prev, imagem: reader.result }));
        reader.readAsDataURL(file);
      }} /></label>
      <button type="submit">{editandoId ? 'Salvar alterações' : 'Cadastrar'}</button>
      {editandoId && <button type="button" className="perigo" onClick={() => { setEditandoId(null); setForm(inicial); }}>Cancelar edição</button>}
    </form>
    <h3>Produtos cadastrados</h3>
    <div className="tabela"><table><thead><tr><th>Produto</th><th>Código de barras</th><th>Quantidade</th><th>Categoria</th><th>Ação</th></tr></thead>
      <tbody>{lista.map(p => <tr key={p.id}><td>{p.nome}</td><td>{p.codigoBarras || '—'}</td><td>{p.quantidadeEstoque}</td><td>{p.categoria === 'Outro' ? p.outraCategoria : p.categoria}</td><td><button type="button" onClick={() => editar(p)}>Editar</button> <button className="perigo" onClick={() => excluir(p.id)}>Excluir</button></td></tr>)}</tbody>
    </table></div>
  </section>;
}
