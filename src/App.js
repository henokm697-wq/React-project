import React from 'react';

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layouts from './pages/Layouts';
import Home from './pages/Home';
import Card from './pages/Card';
import About from './pages/About';
import List from './pages/List';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layouts />}>
          <Route index element={<Home />} />
          <Route path="profile" element={<Card />} />
          <Route path="about" element={<About />} />
          <Route path="users" element={<List />} />
        </Route>
      </Routes>
    </Router>
  );


}

export default App;
