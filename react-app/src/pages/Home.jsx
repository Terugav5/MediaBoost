import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import ParticleCanvas from '../components/ParticleCanvas';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';
import CameraArrival from '../components/CameraArrival';

const Home = () => {
  return (
    <CameraArrival>
      <ParticleCanvas />
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Partners />
      <Footer />
    </CameraArrival>
  );
};

export default Home;


