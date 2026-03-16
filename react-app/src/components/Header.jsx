import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header>
      <div className="Logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <img src="/img/logo.png" alt="Logo MediaBooster" />
        <h4>MediaBoost</h4>
      </div>

      <nav>
        <ul className="Menu">
          <li onClick={() => navigate('/comecar')}><strong>Nossa Agência</strong></li>
          <li><strong>Serviços</strong></li>
          <li><strong>Contato</strong></li>
          <div className="Entrar-Logo">
            <img src="/img/user.png" alt="Usuário" />
            <button onClick={() => navigate('/login')}>
              <strong>Entrar</strong>
            </button>
          </div>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
