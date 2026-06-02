import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TopBar, Frame } from '@shopify/polaris';

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{ background: '#008060', padding: '12px 24px', display: 'flex', gap: '24px', alignItems: 'center' }}>
      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px', marginRight: '16px' }}>
        My Shopify Plugin
      </span>
      {[
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Products', path: '/products' },
        { label: 'Install', path: '/install' },
      ].map(({ label, path }) => (
        <button
          key={path}
          onClick={() => navigate(path)}
          style={{
            background: location.pathname === path ? 'rgba(255,255,255,0.25)' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '6px 14px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: location.pathname === path ? '600' : '400',
            fontSize: '14px',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default NavBar;
