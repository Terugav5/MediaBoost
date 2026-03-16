import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const Cadastro = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Página de Cadastro</h1>
      <p>Componente de cadastro (migrado do cadastro.html)</p>
      <button onClick={() => navigate(-1)} style={{ padding: '10px 20px', cursor: 'pointer', background: '#2563eb', color: 'white', border: 'none', borderRadius: '5px' }}>Voltar</button>
    </div>
  );
};

export default Cadastro;
