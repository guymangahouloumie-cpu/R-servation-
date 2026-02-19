import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Contact from './pages/Contact';
import Reservation from './pages/Reservation.jsx';
import NotFound from './pages/NotFound.jsx';
import Services from './pages/Services.jsx';
import ServiceDetails from './pages/ServicesDetails.jsx';


const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Reservation />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/services' element={<Services />} />
        <Route path='/services/:id' element={<ServiceDetails />} />
        <Route path={"*"} element={<NotFound />} />


      </Routes>

    </BrowserRouter>
  )
}

export default App;