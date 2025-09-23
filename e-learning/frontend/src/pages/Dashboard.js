import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      fetchEnrolledCourses();
    }
  }, [currentUser]);

  const fetchEnrolledCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users/courses');
      setEnrolledCourses(response.data);
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="container">Loading dashboard...</div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Dashboard</h1>
        <button 
          onClick={logout}
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      <div style={{ 
        background: '#f8f9fa', 
        padding: '2rem', 
        borderRadius: '10px', 
        marginBottom: '2rem' 
      }}>
        <h2>Welcome, {currentUser.name}!</h2>
        <p><strong>Email:</strong> {currentUser.email}</p>
        <p><strong>Role:</strong> {currentUser.role}</p>
        <p><strong>Member since:</strong> {new Date(currentUser.createdAt).toLocaleDateString()}</p>
      </div>

      <section>
        <h2>My Enrolled Courses ({enrolledCourses.length})</h2>
        {enrolledCourses.length === 0 ? (
          <p>You haven't enrolled in any courses yet. <a href="/courses">Browse courses</a> to get started!</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
            {enrolledCourses.map(course => (
              <div key={course._id} style={{ 
                border: '1px solid #ddd', 
                padding: '1rem', 
                borderRadius: '8px',
                background: 'white'
              }}>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <p><strong>Instructor:</strong> {course.instructor?.name}</p>
                <p><strong>Price:</strong> ${course.price}</p>
                <button style={{ 
                  width: '100%', 
                  padding: '0.5rem', 
                  backgroundColor: '#28a745', 
                  color: 'white', 
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  marginTop: '1rem'
                }}>
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {currentUser.role === 'instructor' && (
        <section style={{ marginTop: '3rem' }}>
          <h2>Instructor Tools</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{ 
              padding: '1rem 2rem', 
              backgroundColor: '#007bff', 
              color: 'white', 
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}>
              Create New Course
            </button>
            <button style={{ 
              padding: '1rem 2rem', 
              backgroundColor: '#6c757d', 
              color: 'white', 
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}>
              Manage Courses
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
