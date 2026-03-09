import React from 'react';
import Navbar from '../components/Navbar';
import Casita from '../components/Casita';
import Footer from '../components/Footer';
import FondoGalactico from '../components/FondoGalactico';

function CasitaPages() {
  return (
    <div className="casita-page-wrapper">

      <Navbar /> 
      
      <Casita />
      
      <Footer />

      <FondoGalactico />
    </div>
  );
}

export default CasitaPages;