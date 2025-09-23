import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <div className="container">
      <section style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        padding: '4rem 2rem', 
        textAlign: 'center',
        borderRadius: '10px',
        marginBottom: '3rem'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to E-Learning Platform</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          Learn from the best instructors and advance your career with our comprehensive courses.
        </p>
        {!currentUser ? (
          <div>
            <Link to="/register" style={{ 
              display: 'inline-block', 
              padding: '1rem 2rem', 
              backgroundColor: '#ff6b6b', 
              color: 'white', 
              textDecoration: 'none',
              borderRadius: '5px',
              margin: '0 1rem',
              fontSize: '1.1rem'
            }}>
              Get Started
            </Link>
            <Link to="/courses" style={{ 
              display: 'inline-block', 
              padding: '1rem 2rem', 
              border: '2px solid white', 
              color: 'white', 
              textDecoration: 'none',
              borderRadius: '5px',
              margin: '0 1rem',
              fontSize: '1.1rem'
            }}>
              Browse Courses
            </Link>
          </div>
        ) : (
          <div>
            <h2>Welcome back, {currentUser.name}!</h2>
            <Link to="/dashboard" style={{ 
              display: 'inline-block', 
              padding: '1rem 2rem', 
              backgroundColor: '#4ecdc4', 
              color: 'white', 
              textDecoration: 'none',
              borderRadius: '5px',
              margin: '0 1rem',
              fontSize: '1.1rem'
            }}>
              Go to Dashboard
            </Link>
          </div>
        )}
      </section>

      <section style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2>Why Choose Our Platform?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          <div style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '10px' }}>
            <h3>🎓 Expert Instructors</h3>
            <p>Learn from industry professionals with real-world experience.</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '10px' }}>
            <h3>💻 Flexible Learning</h3>
            <p>Study at your own pace, anytime, anywhere.</p>
          </div>
          <div style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '10px' }}>
            <h3>📚 Diverse Courses</h3>
            <p>Choose from a wide range of topics and skill levels.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
