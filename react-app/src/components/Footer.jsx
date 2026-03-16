import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section" style={{ padding: '30px 60px', textAlign: 'center' }}>
      <p style={{ fontSize: '14px', color: '#66667a', margin: 0, fontWeight: 500 }}>
        © {new Date().getFullYear()} MediaBoost Agência. Todos os direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
