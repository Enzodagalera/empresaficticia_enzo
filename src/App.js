import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import Contato from './pages/Contato';
import './App.css';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contato />} />
          <Route path='*' element={<div>Página não encontrada!</div>}/>
        </Routes>
      </div>
    </Router>
  );
}

export default App;