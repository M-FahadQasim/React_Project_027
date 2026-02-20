import React, { useState, useEffect } from 'react';

const StudentInteractionPanel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  const containerStyle = {
    backgroundColor: isDarkTheme ? '#121212' : '#f0f2f5',
    color: isDarkTheme ? '#ffffff' : '#333333',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif',
    transition: 'all 0.3s ease'
  };

  const cardStyle = {
    backgroundColor: isDarkTheme ? '#1e1e1e' : '#ffffff',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
    width: '100%',
    maxWidth: '400px'
  };

  const buttonStyle = {
    padding: '10px 15px',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#007bff',
    color: 'white',
    fontSize: '14px',
    fontWeight: 'bold'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: 'center' }}>Student Interaction Panel</h2>
        <hr style={{ opacity: 0.2 }} />

        <div style={{ margin: '20px 0' }}>
          <p><strong>Status:</strong> {isLoggedIn ? "User Logged In" : "User Logged Out"}</p>
          <button style={buttonStyle} onClick={() => setIsLoggedIn(!isLoggedIn)}>
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </div>

        <div style={{ margin: '20px 0' }}>
          <p><strong>Clicks:</strong> {count}</p>
          <button style={buttonStyle} onClick={() => setCount(prev => prev + 1)}>
            Click Me
          </button>
        </div>

        <div style={{ margin: '20px 0' }}>
          <p><strong>Theme:</strong> {isDarkTheme ? "Dark" : "Light"}</p>
          <button 
            style={{ ...buttonStyle, backgroundColor: '#6c757d' }} 
            onClick={() => setIsDarkTheme(!isDarkTheme)}
          >
            Switch Theme
          </button>
        </div>

        <div style={{ margin: '20px 0' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}><strong>Feedback:</strong></label>
          <input 
            type="text" 
            placeholder="Type your feedback..." 
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
          <p style={{ marginTop: '10px', fontStyle: 'italic', fontSize: '13px' }}>
            Live Preview: {feedback}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentInteractionPanel;
