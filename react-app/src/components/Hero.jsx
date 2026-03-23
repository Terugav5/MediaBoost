import React from 'react';
import { useNavigate } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { useCamera } from './CameraArrival';
import '../index.css';

const Hero = () => {
  const navigate = useNavigate();
  const { snapshotTaken } = useCamera();

  const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.2 });
  const [subtitleRef, subtitleVisible] = useScrollReveal({ threshold: 0.2 });
  const [textRef, textVisible] = useScrollReveal({ threshold: 0.2 });
  const [btnRef, btnVisible] = useScrollReveal({ threshold: 0.2 });

  // Só revelamos se o flash já ocorreu OU se o componente CameraArrival não estiver presente (fallback)
  const isReady = snapshotTaken;

  return (
    <main className={`Hero-Container ${isReady ? 'camera-ready' : 'camera-waiting'}`}>
      <section className="Hero-Content">
        <h1
          ref={titleRef}
          className={`reveal reveal-up ${isReady && titleVisible ? 'revealed' : ''}`}
        >
          <span className="gradient-text">Do tradicional ao digital</span>
          <img src="/img/pontopreto.png" className="ponto-final" alt="." />
        </h1>
        <h3
          ref={subtitleRef}
          className={`reveal reveal-up delay-1 ${isReady && subtitleVisible ? 'revealed' : ''}`}
        >
          A agência parceira do seu crescimento.
        </h3>
        <p
          ref={textRef}
          className={`reveal reveal-up delay-2 ${isReady && textVisible ? 'revealed' : ''}`}
        >
          Somos a MediaBoost, uma agência de São Paulo focada em pequenos e médios negócios. Unimos a força da publicidade tradicional com a precisão do marketing digital, cuidando de tudo, desde campanhas de Google Ads até conteúdo.
        </p>

        <div
          className={`Comecar reveal reveal-up delay-3 ${isReady && btnVisible ? 'revealed' : ''}`}
          ref={btnRef}
        >
          <button onClick={() => navigate('/comecar')}>QUERO COMEÇAR</button>
        </div>
      </section>
    </main>
  );
};

export default Hero;

