import React from 'react';

const Certificates = () => {
  const orgName = "Institute of Computer Engineers of the Philippines - FAITH Chapter";

  const certData = [
    {
      id: 1,
      title: "Backend Development Seminar",
      category: "Seminar",
      description: `Organized by the ${orgName}.`,
      tech: ["Backend", "Software Architecture"],
      image: "💻"
    },
    {
      id: 2,
      title: "Arduino Workshop",
      category: "Workshop",
      description: `Organized by the ${orgName}.`,
      tech: ["Arduino", "Hardware Integration", "C++"],
      image: "🤖"
    },
    {
      id: 3,
      title: "Embedded Programming with MicroPython",
      category: "Seminar",
      description: `Organized by the ${orgName}.`,
      tech: ["Embedded Systems", "MicroPython", "Microcontrollers"],
      image: "🐍"
    },
    {
      id: 4,
      title: "The Essential Guide to the Design of RISC-C Microprocessors",
      category: "Seminar",
      description: `Organized by the ${orgName}.`,
      tech: ["RISC-C", "Microprocessors", "Computer Architecture"],
      image: "📟"
    },
    {
      id: 5,
      title: "Building Intelligence: Where Computer Engineering Meets Data Science",
      category: "Seminar",
      description: `Organized by the ${orgName}.`,
      tech: ["Data Science", "Artificial Intelligence", "Engineering"],
      image: "🧠"
    },
    {
      id: 6,
      title: "Line Following Robot Robotics Workshop",
      category: "Workshop",
      description: `Organized by the ${orgName}.`,
      tech: ["Robotics", "Sensors", "Automation"],
      image: "🏎️"
    },
    {
      id: 7,
      title: "C Programming Workshop",
      category: "Workshop",
      description: `Organized by the ${orgName}.`,
      tech: ["C", "System Programming"],
      image: "⌨️"
    },
    {
      id: 8,
      title: "C++ Programming Workshop",
      category: "Workshop",
      description: `Organized by the ${orgName}.`,
      tech: ["C++", "Object-Oriented Programming"],
      image: "⚙️"
    },
    {
      id: 9,
      title: "Application Development with Database Integration",
      category: "Seminar",
      description: `Organized by the ${orgName}.`,
      tech: ["App Development", "Databases", "SQL"],
      image: "🗄️"
    }
  ];

  return (
    <section id="certificates" className="certificates-section">
      <div className="section-header">
        <h2 className="section-title">Seminars & Workshops</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">Continuous learning and professional development.</p>
      </div>

      <div className="certificates-container">
        {certData.map((cert) => (
          <div key={cert.id} className="cert-card premium-glass">
            <div className="cert-visual">
              <span className="cert-emoji" role="img" aria-label={cert.title}>
                {cert.image}
              </span>
            </div>
            <div className="cert-info">
              <span className="cert-cat">{cert.category}</span>
              <h3 className="cert-name">{cert.title}</h3>
              <p className="cert-text">{cert.description}</p>
              <div className="cert-tech-stack">
                {cert.tech.map((t, index) => (
                  <span key={index} className="tech-pill">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;