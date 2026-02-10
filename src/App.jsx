import React from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Vehicles from './components/Vehicles';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Vehicles />
        <Packages />
        <Gallery />
        <Contact />
        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
