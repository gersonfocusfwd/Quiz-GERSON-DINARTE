import React from 'react';
import AdminDashboard from '../../components/admin/AdminDashboard';
import '../../styles/Admin.css'; 
import NavbarAdmin from '../../components/admin/NavbarAdmin';
import FondoGalactico from '../../components/FondoGalactico';
const AdminDashboardPages = () => {
    return (
        <div className="admin-page-layout">

            <main className="admin-main-wrapper">
                <AdminDashboard />
            </main>
               <NavbarAdmin/>
               <FondoGalactico />
               
        </div>
    );
};

export default AdminDashboardPages;