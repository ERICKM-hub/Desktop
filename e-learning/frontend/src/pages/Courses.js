import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courses');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
    setLoading(false);
  };

  const enrollCourse = async (courseId) => {
    if (!currentUser) {
      alert('Please login to enroll in courses');
      return;
    }

    try {
      await axios.post(`http://localhost:5000/api/courses/${courseId}/enroll`);
      alert('Enrolled successfully!');
      fetchCourses(); // Refresh courses to update enrollment status
    } catch (error) {
      alert(error.response?.data?.message || 'Error enrolling in course');
    }
  };

  if (loading) return <div className="container">Loading courses...</div>;

  return (
    <div className="container">
      <h1>Available Courses</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {courses.map(course => (
          <div key={course._id} style={{ border: '1px solid #ddd', padding: '1.5rem', borderRadius: '8px', background: 'white' }}>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <p><strong>Instructor:</strong> {course.instructor?.name}</p>
            <p><strong>Price:</strong> ${course.price}</p>
            <p><strong>Category:</strong> {course.category}</p>
            <p><strong>Students enrolled:</strong> {course.enrolledStudents?.length || 0}</p>
            <button 
              onClick={() => enrollCourse(course._id)}
              style={{ 
                width: '100%', 
                padding: '0.75rem', 
                backgroundColor: '#007bff', 
                color: 'white', 
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '1rem'
              }}
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
