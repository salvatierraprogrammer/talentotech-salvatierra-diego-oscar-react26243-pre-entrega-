import React from 'react';
import { Outlet } from 'react-router-dom'; // 1. Importamos Outlet
import Header from './Header.jsx';
import Footer from './Footer.jsx';

const Layout = () => {
  return (
   <div>
    <Header />
    <main>
        {/* 2. Reemplazamos {children} por <Outlet /> */}
        <Outlet />
    </main>
    <Footer />
   </div>
  );
};

export default Layout;
