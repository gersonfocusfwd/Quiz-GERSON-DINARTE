import { Routes, Route } from 'react-router-dom';
import CasitaPages from '../pages/CasitaPages'; 
import ClipsPages from '../pages/clipsPages';
import TiendaPages from '../pages/TiendaPages';
import LoginPages from '../pages/LoginPages';
import RegistroPages from '../pages/RegistroPages';
import UsuarioPages from '../pages/UsuarioPages';
import AdminDashboardPages from '../pages/admin/AdminDashboardPages';
import CarritoPages from "../pages/CarritoPages";
import LandingPages from "../pages/LandingPages";



function Routing() {
  return (
    <Routes>
      <Route path="/" element={<LandingPages />} />


      <Route path="/CasitaPages" element={<CasitaPages />} />
      <Route path="/LandingPages" element={<LandingPages />} />
      <Route path="/clips" element={<ClipsPages />} />
      <Route path="/TiendaPages" element={<TiendaPages />} />
       <Route path="/CarritoPages" element={<CarritoPages />} />
  
      
      <Route path="/LoginPages" element={<LoginPages />} />
      <Route path="/Registro" element={<RegistroPages />} />
      <Route path="/AdminDashboardPages" element={<AdminDashboardPages />} />

      <Route path="/Usuario" element={<UsuarioPages />} />
    </Routes>
  );
}

export default Routing;