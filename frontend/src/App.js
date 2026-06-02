import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Install from './pages/Install';
import NavBar from './components/NavBar';

function App() {
  return (
    <AppProvider i18n={enTranslations}>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/install" element={<Install />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
