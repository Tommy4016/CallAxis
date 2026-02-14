import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Diagnosis from './components/Diagnosis';
import System from './components/System';
import UseCases from './components/UseCases';
import Proof from './components/Proof';
import WhyCallAxis from './components/WhyCallAxis';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navigation />
      <main>
        <Hero />
        <Diagnosis />
        <System />
        <UseCases />
        <Proof />
        <WhyCallAxis />
      </main>
      <Footer />
    </div>
  );
}

export default App;
