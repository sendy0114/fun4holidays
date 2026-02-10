import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Vehicles from './components/Vehicles';
import Packages from './components/Packages';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Vehicles />
      <Packages />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
