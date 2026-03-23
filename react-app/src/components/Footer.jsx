import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        {/* Top row */}
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/img/logo.png" alt="MediaBoost" />
              <h4>MediaBoost</h4>
            </div>
            <p>
              Agência de São Paulo especializada em transformar pequenos e médios
              negócios com estratégias de marketing digital de alta performance.
            </p>
          </div>

          {/* Links */}
          <div className="footer-links-group">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#">Sobre nós</a></li>
              <li><a href="#">Cases de sucesso</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Trabalhe conosco</a></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4>Serviços</h4>
            <ul>
              <li><a href="#">Google Ads</a></li>
              <li><a href="#">Marketing de Conteúdo</a></li>
              <li><a href="#">Publicidade Tradicional</a></li>
              <li><a href="#">Gestão de Redes Sociais</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h4>Contato</h4>
            <p>📍 São Paulo, SP — Brasil</p>
            <p>📧 contato@mediaboost.com.br</p>
            <p>📞 (11) 99999-0000</p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram" className="social-btn">in</a>
              <a href="#" aria-label="LinkedIn" className="social-btn">Li</a>
              <a href="#" aria-label="WhatsApp" className="social-btn">W</a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MediaBoost Agência. Todos os direitos reservados.</p>
          <div className="footer-legal">
            <a href="#">Política de Privacidade</a>
            <span>·</span>
            <a href="#">Termos de Uso</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
