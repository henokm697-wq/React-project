import React from 'react';

import './App.css';
import Registration from './components/Registration';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HookForm from './components/HookForm';

import Login from './components/login';
import Home from './components/Home';
import Users from './components/Users';

function App() {
  return (
    <div className="App" >
      <div className="content">


        <Router>
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/signup' element={<HookForm />} />
            <Route path='/home' element={<Home />} />
            <Route path='/users' element={<Users />} />

          </Routes>
        </Router>

      </div>
    </div>


  );


}

export default App;
