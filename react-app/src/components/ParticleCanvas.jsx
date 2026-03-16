import React, { useEffect, useRef } from 'react';

const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particlesArray = [];
    const colors = ['#3b82ff', '#a855f7', '#6366f1', '#38bdf8', '#818cf8', '#c084fc'];
    const particleCount = 200;
    let animationFrameId;
    let globalOpacity = 1;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    // Controla a opacidade das partículas conforme o scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadeStart = window.innerHeight * 0.3;  // Começa a sumir a 30% da tela
      const fadeEnd = window.innerHeight * 0.85;    // Some completamente a 85%

      if (scrollY <= fadeStart) {
        globalOpacity = 1;
      } else if (scrollY >= fadeEnd) {
        globalOpacity = 0;
      } else {
        globalOpacity = 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);
      }
    };

    class Particle {
      constructor() {
        this.size = Math.random() * 2.5 + 0.5;
        this.angle = Math.random() * Math.PI * 2;
        this.radius = Math.random() * 160 + 120;
        this.spinSpeed = Math.random() * 0.002 + 0.0005;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.blinkSpeed = Math.random() * 0.03 + 0.01;
        this.blinkOffset = Math.random() * Math.PI * 2;
      }

      update() {
        this.angle += this.spinSpeed;

        // Posicionamento fixo no meio direita
        const centerX = window.innerWidth * 0.80;
        const centerY = window.innerHeight * 0.50;

        this.x = centerX + Math.cos(this.angle) * this.radius;
        this.y = centerY + Math.sin(this.angle) * this.radius;

        this.draw();
      }

      draw() {
        const opacity = (Math.sin(Date.now() * this.blinkSpeed + this.blinkOffset) + 1) / 2;
        ctx.save();
        ctx.globalAlpha = opacity * 0.95 * globalOpacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const init = () => {
      particlesArray = [];
      for (let i = 0; i < particleCount; i++) {
        particlesArray.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (globalOpacity > 0.01) {
        for (let i = 0; i < particlesArray.length; i++) {
          particlesArray[i].update();
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', handleScroll, { passive: true });
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas id="particleCanvas" ref={canvasRef} />;
};

export default ParticleCanvas;
