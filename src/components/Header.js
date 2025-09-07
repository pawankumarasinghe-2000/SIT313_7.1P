import React from 'react';
import { Link } from 'react-router-dom';
import './styling/Header.css';

const Header = ({ userEmail, onLogout }) => {
  return (
    <header className="header" style={{ backgroundColor: '#222', padding: '0.5rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              DEV@Deakin
            </Link>
          </div>
          {userEmail && (
            <div style={{ color: 'white', fontWeight: 'bold', marginTop: '0.2rem', fontSize: '1rem' }}>
              Logged in as: {userEmail}
            </div>
          )}
        </div>
        <div style={{ flex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="search">
            <input type="text" placeholder="Search..." className="search-input" style={{ padding: '8px', borderRadius: '4px', border: 'none', width: '250px' }} />
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
          <nav className="nav" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/post" className="nav-link" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Post</Link>
            <Link to="/login" className="nav-link" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
            {userEmail && (
              <button type="button" style={{ backgroundColor: "red", color: "white", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer", fontWeight: 'bold' }} onClick={onLogout}>Logout</button>
            )}
          </nav>
        </div>
      </div>
  {/* 'Logged in as' now appears under the logo on the left */}
    </header>
  );
};

export default Header;
