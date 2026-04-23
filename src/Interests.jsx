import React from 'react';

const Interests = () => {
  const interestsData = [
    {
      id: 1,
      title: "Software Engineering",
      icon: "💻",
      description: "Building interactive web applications and writing clean, efficient code."
    },
    {
      id: 2,
      title: "IoT & Hardware",
      icon: "🤖",
      description: "Tinkering with microcontrollers, robotics, and hardware-software integration."
    },
    {
      id: 3,
      title: "Photojournalism",
      icon: "📸",
      description: "Capturing compelling stories through the lens of a camera."
    },
    {
      id: 4,
      title: "Creative Writing",
      icon: "✍️",
      description: "Drafting articles, scripts, and engaging in sports journalism."
    },
    {
      id: 5,
      title: "Film & Video Editing",
      icon: "🎞️",
      description: "Directing and cutting short films to bring narratives to life."
    },
    {
      id: 6,
      title: "Esports & Gaming",
      icon: "🎮",
      description: "Applying strategic thinking and teamwork in competitive gaming environments."
    }
  ];

  return (
    <section id="interests" className="interests-section">
      <div className="section-header">
        <h2 className="section-title">Beyond the Academics</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">What keeps me inspired and creative outside the classroom.</p>
      </div>

      <div className="interests-grid">
        {interestsData.map((interest) => (
          <div key={interest.id} className="interest-card">
            <div className="interest-icon-wrapper">
              <span className="interest-icon">{interest.icon}</span>
            </div>
            <h3 className="interest-title">{interest.title}</h3>
            <div className="interest-desc-wrapper">
              <p className="interest-desc">{interest.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Interests;