import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ 
      backgroundColor: '#343a40', 
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/" style={{ 
          color: 'white', 
          textDecoration: 'none', 
          fontSize: '1.5rem', 
          fontWeight: 'bold',
          marginRight: '2rem'
        }}>
          E-Learning
        </Link>
        <Link to="/courses" style={{ 
          color: 'white', 
          textDecoration: 'none', 
          margin: '0 1rem',
          padding: '0.5rem 1rem',
          borderRadius: '4px'
        }}>
          Courses
        </Link>
      </div>

      <div>
        {currentUser ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'white' }}>Welcome, {currentUser.name}</span>
            <Link to="/dashboard" style={{ 
              color: 'white', 
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              border: '1px solid white',
              borderRadius: '4px'
            }}>
              Dashboard
            </Link>
            <button 
              onClick={handleLogout}
              style={{ 
                padding: '0.5rem 1rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div>
            <Link to="/login" style={{ 
              color: 'white', 
              textDecoration: 'none',
              margin: '0 0.5rem',
              padding: '0.5rem 1rem',
              border: '1px solid white',
              borderRadius: '4px'
            }}>
              Login
            </Link>
            <Link to="/register" style={{ 
              color: 'white', 
              textDecoration: 'none',
              margin: '0 0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#007bff',
              borderRadius: '4px'
            }}>
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
