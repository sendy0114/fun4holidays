import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Vehicles from './components/Vehicles';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Packages from './components/Packages';
import Contact from './components/Contact';
import CurrencyConverter from './components/CurrencyConverter';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Vehicles />
      <Gallery />
      <Testimonials />
      <Packages />
      <Contact />
      <Footer />
      <CurrencyConverter />
    </div>
  );
}

export default App;
