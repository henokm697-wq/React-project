import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ViewStudent from './students/ViewStudent';
import Add_Student from './students/Add_Student';
import View from './students/View';
import Update from './students/Update';
function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<ViewStudent />} />
          <Route path='/student/create' element={<Add_Student />} />
          <Route path='/Students/view/:studentid' element={<View />} />
          <Route path='/Students/edit/:studentid' element={<Update />} />
        </Routes>
      </Router>


    </div>

  );


}

export default App;
