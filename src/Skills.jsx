import React from 'react';

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-header">
        <h2 className="section-title">Skills</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">A comprehensive overview of my technical capabilities and professional competencies.</p>
      </div>

      <div className="bento-grid">
        
        {/* Core Software - Progress Bars */}
        <div className="bento-card span-2 premium-glass">
          <div className="bento-header">
            <span className="bento-icon">💻</span>
            <h3>Software & Programming</h3>
          </div>
          <div className="bento-body multi-column">
            <div className="skill-bar-group">
              <div className="skill-info"><span>C++</span><span>Advanced</span></div>
              <div className="skill-track"><div className="skill-fill" style={{width: '85%'}}></div></div>
            </div>
            <div className="skill-bar-group">
              <div className="skill-info"><span>JavaScript / ReactJS</span><span>Intermediate</span></div>
              <div className="skill-track"><div className="skill-fill" style={{width: '75%'}}></div></div>
            </div>
            <div className="skill-bar-group">
              <div className="skill-info"><span>HTML & CSS</span><span>Advanced</span></div>
              <div className="skill-track"><div className="skill-fill" style={{width: '90%'}}></div></div>
            </div>
            <div className="skill-bar-group">
              <div className="skill-info"><span>Python</span><span>Familiar</span></div>
              <div className="skill-track"><div className="skill-fill" style={{width: '60%'}}></div></div>
            </div>
          </div>
        </div>

        {/* Hardware & Engineering */}
        <div className="bento-card premium-glass accent-border">
          <div className="bento-header">
            <span className="bento-icon">⚙️</span>
            <h3>Hardware & Tools</h3>
          </div>
          <div className="bento-body">
            <div className="chip-container">
              <span className="tech-chip">Arduino</span>
              <span className="tech-chip">ESP32</span>
              <span className="tech-chip">Proteus</span>
              <span className="tech-chip">MATLAB</span>
              <span className="tech-chip">Git/GitHub</span>
              <span className="tech-chip">Circuit Design</span>
              <span className="tech-chip">IoT Integration</span>
            </div>
          </div>
        </div>

        {/* Work Ethics & Soft Skills */}
        <div className="bento-card span-2 premium-glass dark-variant">
          <div className="bento-header">
            <span className="bento-icon">🤝</span>
            <h3 style={{color: 'var(--white)'}}>Professional Competencies</h3>
          </div>
          <div className="bento-body flex-list">
            <div className="comp-item">
              <strong>Analytical Thinking</strong>
              <p>Strong problem-solving and critical thinking skills honed through complex engineering coursework.</p>
            </div>
            <div className="comp-item">
              <strong>Project Management</strong>
              <p>Highly organized with a proven track record of meeting strict deadlines and managing team workflows.</p>
            </div>
            <div className="comp-item">
              <strong>Adaptability</strong>
              <p>Quick to learn new technologies and adapt to shifting project requirements with acute attention to detail.</p>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="bento-card premium-glass">
          <div className="bento-header">
            <span className="bento-icon">🌍</span>
            <h3>Communication</h3>
          </div>
          <div className="bento-body vertical-center">
            <div className="language-item">
              <span className="lang-name">Filipino</span>
              <span className="lang-level">Native / Bilingual</span>
            </div>
            <div className="language-divider"></div>
            <div className="language-item">
              <span className="lang-name">English</span>
              <span className="lang-level">Highly Proficient</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;