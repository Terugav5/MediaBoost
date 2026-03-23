import React from 'react';
import './Partners.css';

const Partners = () => {
  return (
    <section className="partners-section">
      <div className="partners-container">
        <h2 className="partners-title">
          Impulsionando o <span className="partners-gradient">crescimento dos negócios</span>
        </h2>
        
        <div className="partners-track-wrapper">
          <div className="partners-track">
            {/* Duplicated for marquee effect setup, though we can just flex center if we want static */}
            <div className="partners-logo">
              <span className="logo-text">COMPASS</span>
            </div>
            
            <div className="partners-logo circle-logo">
              <span className="logo-text">21</span>
            </div>
            
            <div className="partners-logo kw-logo">
              <span className="logo-text kw-lg">kw</span>
              <span className="logo-text kw-sm">KELLERWILLIAMS</span>
            </div>
            
            <div className="partners-logo">
              <span className="logo-text">homebrella</span>
            </div>
            
            <div className="partners-logo pm-logo">
              <span className="logo-text pm-bold">property<br/></span>
              <span className="logo-text pm-light">minder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
