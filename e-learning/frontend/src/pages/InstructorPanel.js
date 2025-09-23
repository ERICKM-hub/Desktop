import React from 'react';
import { useAuth } from '../context/AuthContext';

const InstructorPanel = () => {
  const { currentUser } = useAuth();

  if (currentUser?.role !== 'instructor') {
    return (
      <div className="container">
        <h2>Access Denied</h2>
        <p>You need to be an instructor to access this panel.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Instructor Panel</h1>
      <p>Welcome to your instructor dashboard, {currentUser.name}!</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        <div style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Create New Course</h3>
          <p>Design and publish a new course for students.</p>
          <button style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Create Course
          </button>
        </div>

        <div style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Manage Courses</h3>
          <p>Edit and update your existing courses.</p>
          <button style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#28a745', 
            color: 'white', 
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Manage Courses
          </button>
        </div>

        <div style={{ padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Student Analytics</h3>
          <p>View insights about your students' progress.</p>
          <button style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#6c757d', 
            color: 'white', 
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            View Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorPanel;
