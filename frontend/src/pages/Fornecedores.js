import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Feedback from '../components/Feedback';

const inicial = { nomeEmpresa:'', cnpj:'', endereco:'', telefone:'', email:'', contatoPrincipal:'' };

export default function Fornecedores() {
  const [form, setForm] = useState(inicial);
  const [lista, setLista] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState(false);
  const [editandoId, setEditandoId] = useState(null);;

  async function carregar() {
    try { setLista(await api.listarFornecedores()); }
    catch (e) { setMensagem(e.message); setErro(true); }
  }
  useEffect(() => { carregar(); }, []);
  function alterar(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function cadastrar(e) {
    e.preventDefault(); setMensagem('');
    try {
      const resposta = editandoId
        ? await api.atualizarFornecedor(editandoId, form)
        : await api.criarFornecedor(form);
      setMensagem(resposta.mensagem); setErro(false); setForm(inicial); setEditandoId(null); carregar();
    } catch (e) {
      const detalhes = e.data?.erros ? Object.values(e.data.erros).join(' ') : '';
      setMensagem(`${e.message} ${detalhes}`); setErro(true);
    }
  }

  function editar(f) {
    setEditandoId(f.id);
    setForm({ nomeEmpresa:f.nomeEmpresa, cnpj:f.cnpj, endereco:f.endereco, telefone:f.telefone, email:f.email, contatoPrincipal:f.contatoPrincipal });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function excluir(id) {
    if (!window.confirm('Deseja excluir este fornecedor?')) return;
    try { const r = await api.excluirFornecedor(id); setMensagem(r.mensagem); setErro(false); carregar(); }
    catch (e) { setMensagem(e.message); setErro(true); }
  }

  return <section>
    <h2>Cadastro de Fornecedor</h2>
    <Feedback mensagem={mensagem} erro={erro} />
    <form className="formulario" onSubmit={cadastrar}>
      <label>Nome da Empresa *<input name="nomeEmpresa" value={form.nomeEmpresa} onChange={alterar} placeholder="Insira o nome da empresa" required /></label>
      <label>CNPJ *<input name="cnpj" value={form.cnpj} onChange={alterar} placeholder="00.000.000/0000-00" required maxLength="18" /></label>
      <label className="largura-total">Endereço *<textarea name="endereco" value={form.endereco} onChange={alterar} placeholder="Insira o endereço completo da empresa" required /></label>
      <label>Telefone *<input name="telefone" value={form.telefone} onChange={alterar} placeholder="(00) 0000-0000" required /></label>
      <label>E-mail *<input type="email" name="email" value={form.email} onChange={alterar} placeholder="exemplo@fornecedor.com" required /></label>
      <label className="largura-total">Contato Principal *<input name="contatoPrincipal" value={form.contatoPrincipal} onChange={alterar} placeholder="Nome do contato principal" required /></label>
      <button type="submit">{editandoId ? 'Salvar alterações' : 'Cadastrar'}</button>
      {editandoId && <button type="button" className="perigo" onClick={() => { setEditandoId(null); setForm(inicial); }}>Cancelar edição</button>}
    </form>
    <h3>Fornecedores cadastrados</h3>
    <div className="tabela"><table><thead><tr><th>Empresa</th><th>CNPJ</th><th>Contato</th><th>Ação</th></tr></thead>
      <tbody>{lista.map(f => <tr key={f.id}><td>{f.nomeEmpresa}</td><td>{f.cnpj}</td><td>{f.contatoPrincipal}</td><td><button type="button" onClick={() => editar(f)}>Editar</button> <button className="perigo" onClick={() => excluir(f.id)}>Excluir</button></td></tr>)}</tbody>
    </table></div>
  </section>;
}
