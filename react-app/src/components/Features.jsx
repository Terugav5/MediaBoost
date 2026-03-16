import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const Features = () => {
  const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.3 });
  const [card1Ref, card1Visible] = useScrollReveal({ threshold: 0.2 });
  const [card2Ref, card2Visible] = useScrollReveal({ threshold: 0.2 });
  const [card3Ref, card3Visible] = useScrollReveal({ threshold: 0.2 });

  const cards = [
    {
      img: '/img/computador.png',
      title: 'Google Ads & Digital',
      description: 'Campanhas de alta performance voltadas para conversão. Expandimos a presença da sua marca usando estratégias eficientes na web.',
      ref: card1Ref,
      visible: card1Visible,
      delay: 'delay-1',
    },
    {
      img: '/img/alvoss.png',
      title: 'Marketing de Conteúdo',
      description: 'Construção de autoridade através de estratégias de conteúdo sob medida, mantendo um estilo clean, moderno e bem direto.',
      ref: card2Ref,
      visible: card2Visible,
      delay: 'delay-2',
    },
    {
      img: '/img/analise.png',
      title: 'Publicidade Tradicional',
      description: 'Nossa raiz forte de São Paulo. Conectamos soluções offline robustas com o mundo digital para resultados completos.',
      ref: card3Ref,
      visible: card3Visible,
      delay: 'delay-3',
    },
  ];

  return (
    <section className="features-section">
      <h2
        className={`features-title reveal reveal-up ${titleVisible ? 'revealed' : ''}`}
        ref={titleRef}
      >
        Cresça com estratégias <span className="gradient-text">Inteligentes</span>
      </h2>
      <div className="features-grid">
        {cards.map((card, index) => (
          <div
            className={`feature-card reveal reveal-scale ${card.delay} ${card.visible ? 'revealed' : ''}`}
            key={index}
            ref={card.ref}
          >
            <div className="feature-img-wrapper">
              <img src={card.img} alt={card.title} />
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
