import React, { useState } from 'react';
import './App.css';

const About = () => {
  // 1. Define your content data
  const aboutData = [
    {
      id: 'identity',
      tabLabel: 'Identity & Philosophy',
      title: 'Professional Introduction',
      image: '/images/aboutme1.png',
      alt: 'Carla Jem Banzuela',
      text: 'I am Carla Jem R. Banzuela, a dedicated Computer Engineering undergraduate with a profound commitment to academic and technical excellence. I view the pursuit of engineering as a continuous climb; while the technical challenges inherent in system development are complex, achieving an optimized solution provides a rewarding view from the top. This professional journey is sustained by the steadfast encouragement of my brother, JC, whose support inspires my dedication to continuous growth and achievement.'
    },
    {
      id: 'academics',
      tabLabel: 'Academic Background',
      title: 'Academic Background & Specialization',
      image: '/images/aboutme2.jpeg',
      alt: 'Hardware Integration Workspace',
      text: 'My academic foundation is built upon the rigorous study of control systems, electronics, and digital logic. I chose Computer Engineering due to the unique challenge of bridging the gap between physical hardware and logical software. My technical experience encompasses the development of Internet of Things (IoT) systems using ESP32 microcontrollers, as well as modeling automated infrastructure controllers through Verilog. Additionally, I have applied principles of mechanics to engineer competitive Bluetooth-controlled robotic units.'
    },
    {
      id: 'career',
      tabLabel: 'Career Aspirations',
      title: 'Career Goals & Core Strengths',
      image: '/images/aboutme3.jpg',
      alt: 'Professional Aspirations',
      text: 'I am characterized by a meticulous approach to system verification and a capacity for rigorous analytical problem-solving. These qualities allow me to effectively manage complex engineering tasks from conceptualization to implementation. My primary professional objective is to become a Software Engineer. I aspire to design and develop efficient, secure, and automated software infrastructures that address modern technological challenges and contribute to the advancement of the field.'
    }
  ];

  // 2. Set up the state for interactivity (Defaults to the first tab)
  const [activeTab, setActiveTab] = useState(aboutData[0]);

  return (
    <section id="about" className="about-section">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <div className="title-underline"></div>
      </div>

      <div className="about-interactive-container">
        
        {/* Interactive Tab Navigation */}
        <div className="about-tabs">
          {aboutData.map((tab) => (
            <button
              key={tab.id}
              className={`about-tab-btn ${activeTab.id === tab.id ? 'active-tab' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.tabLabel}
            </button>
          ))}
        </div>

        {/* Dynamic Content Display Area */}
        <div className="about-content-display glass-panel">
          {/* We use the 'key' prop here so React knows to re-trigger the CSS animation when the tab changes */}
          <div className="about-dynamic-grid" key={activeTab.id}>
            
            <div className="about-image-wrapper">
              <img 
                src={activeTab.image} 
                alt={activeTab.alt} 
                className="about-interactive-image" 
              />
              <div className="image-overlay"></div>
            </div>

            <div className="about-text-wrapper">
              <h3 className="about-dynamic-title">{activeTab.title}</h3>
              <p className="about-dynamic-text">{activeTab.text}</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;