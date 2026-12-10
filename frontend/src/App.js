import React, { useState } from 'react';
import Fornecedores from './pages/Fornecedores';
import Produtos from './pages/Produtos';
import Associacao from './pages/Associacao';
import './App.css';

export default function App() {
  const [pagina, setPagina] = useState('produtos');
  return <div className="app">
    <header><div><h1>Sistema de Controle de Estoque</h1><p>Projeto Integrador — Full Stack</p></div></header>
    <nav>
      <button className={pagina === 'produtos' ? 'ativo' : ''} onClick={() => setPagina('produtos')}>Produtos</button>
      <button className={pagina === 'fornecedores' ? 'ativo' : ''} onClick={() => setPagina('fornecedores')}>Fornecedores</button>
      <button className={pagina === 'associacao' ? 'ativo' : ''} onClick={() => setPagina('associacao')}>Associação Produto/Fornecedor</button>
    </nav>
    <main>{pagina === 'produtos' ? <Produtos /> : pagina === 'fornecedores' ? <Fornecedores /> : <Associacao />}</main>
    <footer>FACULDADE GRAN — Projeto Disciplina Projeto Integrador</footer>
  </div>;
}
