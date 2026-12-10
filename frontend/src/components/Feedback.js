import React from 'react';
export default function Feedback({ mensagem, erro }) {
  if (!mensagem) return null;
  return <p className={erro ? 'feedback erro' : 'feedback sucesso'} role="status">{mensagem}</p>;
}
