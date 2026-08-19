import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import Footer from './Footer';

export default function MainLayout() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="main-viewport">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
