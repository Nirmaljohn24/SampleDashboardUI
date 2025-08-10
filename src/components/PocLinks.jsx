import React from 'react';

export default function PocLinks({ onNav, activeView }) {
  return (
    <nav style={{marginTop: 18}}>
      <ul style={{listStyle: 'none', padding: 0, color: '#3730a3', fontWeight: 500, fontSize: 15}}>
        <li style={{marginBottom: 10}}>
          <button
            onClick={() => onNav && onNav('dashboard')}
            style={{
              background: 'none',
              border: 'none',
              color: activeView === 'dashboard' ? '#fff' : '#3730a3',
              backgroundColor: activeView === 'dashboard' ? '#6366f1' : 'transparent',
              borderRadius: 6,
              padding: '6px 14px',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
              transition: 'background 0.2s, color 0.2s',
            }}
          >
            Dashboard
          </button>
        </li>
        <li style={{marginBottom: 10}}>
          <button
            onClick={() => onNav && onNav('products')}
            style={{
              background: 'none',
              border: 'none',
              color: activeView === 'products' ? '#fff' : '#3730a3',
              backgroundColor: activeView === 'products' ? '#f59e42' : 'transparent',
              borderRadius: 6,
              padding: '6px 14px',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
              transition: 'background 0.2s, color 0.2s',
            }}
          >
            Products
          </button>
        </li>
        <li style={{marginBottom: 10}}><a href="#login" style={{textDecoration: 'none', color: '#3730a3'}}></a></li>
        <li style={{marginBottom: 10}}><a href="#signup" style={{textDecoration: 'none', color: '#3730a3'}}></a></li>
        <li>
          <button
            onClick={() => onNav && onNav('about')}
            style={{
              background: 'none',
              border: 'none',
              color: activeView === 'about' ? '#fff' : '#3730a3',
              backgroundColor: activeView === 'about' ? '#6366f1' : 'transparent',
              borderRadius: 6,
              padding: '6px 14px',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
              transition: 'background 0.2s, color 0.2s',
            }}
          >
            About POC
          </button>
        </li>
      </ul>
    </nav>
  );
}
