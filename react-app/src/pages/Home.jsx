import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ParticleCanvas from '../components/ParticleCanvas';
import Features from '../components/Features';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <ParticleCanvas />
      <Header />
      <Hero />
      <Features />
      <Footer />
    </>
  );
};

export default Home;

