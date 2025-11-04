import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="container">
          <h1>Welcome to TaskMaster</h1>
          <p className="subtitle">
            Your simple task management app built with React and Node.js
          </p>
          <div className="cta-buttons">
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2>Everything You Need</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>📝 Create Tasks</h3>
              <p>Add new tasks with titles and descriptions</p>
            </div>
            <div className="feature-card">
              <h3>✅ Complete Tasks</h3>
              <p>Mark tasks as done when finished</p>
            </div>
            <div className="feature-card">
              <h3>✏️ Edit Tasks</h3>
              <p>Update your tasks anytime</p>
            </div>
            <div className="feature-card">
              <h3>🗑️ Delete Tasks</h3>
              <p>Remove tasks you don't need</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;