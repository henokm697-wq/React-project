import React from 'react';

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layouts from './pages/Layouts';
import Home from './pages/Home';
import Card from './pages/Card';
import About from './pages/About';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layouts />}>
          <Route index element={<Home />} />
          <Route path="profile" element={<Card />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </Router>
  );


}

export default App;
