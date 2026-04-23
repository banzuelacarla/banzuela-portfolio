import React, { useState, useEffect } from 'react';
import './App.css';

const Home = () => {
  // Typewriter effect for the subtitle
  const [typedText, setTypedText] = useState('');
  const fullText = "Computer Engineering Student | Aspiring Software Developer";
  
  useEffect(() => {
    let currentText = '';
    let currentIndex = 0;
    
    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        currentText += fullText[currentIndex];
        setTypedText(currentText);
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 40); 
    
    return () => clearInterval(typingInterval);
  }, []);

  // Clickable Status Badge state
  const [isSystemOnline, setIsSystemOnline] = useState(true);

  return (
    <section id="home" className="home-section">
      <div className="background-decoration"></div>
      
      <div className="home-content-wrapper glass-panel">
        <div className="text-container">
          
          {/* Interactive Status Badge */}
          <div 
            className={`status-badge ${isSystemOnline ? 'online' : 'compiling'}`}
            onClick={() => setIsSystemOnline(!isSystemOnline)}
            title="Click to toggle system status!"
          >
            <span className="status-dot"></span>
            {isSystemOnline ? "System Online: Ready to Code" : "System Compiling: Learning in Progress..."}
          </div>

          <h1 className="name-title">Carla Jem R. Banzuela</h1>
          
          <h2 className="prof-title">
            {typedText}<span className="blinking-cursor">|</span>
          </h2>
          
          <p className="academic-summary">
            A dedicated Computer Engineering undergraduate committed to the rigorous application of engineering principles. Proficient in designing, analyzing, and implementing complex technological solutions, with a strong foundation in both hardware integration and software development.
          </p>

          {/* New Detailed Section: Focus Areas (Replaced the buttons) */}
          <div className="core-competencies">
            <p className="competencies-label">Current Focus Areas:</p>
            <div className="competency-tags">
              <span className="tech-tag">Hardware Architecture</span>
              <span className="tech-tag">Software Engineering</span>
              <span className="tech-tag">System Design</span>
              <span className="tech-tag">Full-Stack Dev</span>
            </div>
          </div>
          
        </div>

        <div className="photo-container">
          <div className="photo-frame">
            <img 
              src="/images/profile.jpeg" 
              alt="Carla Jem Banzuela - Professional Portrait" 
              className="professional-photo"
            />
            <div className="photo-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;