import React from 'react';

const Resume = () => {
  return (
    <section id="resume" className="resume-section">
      <div className="section-header">
        <h2 className="section-title">RESUME</h2>
        <div className="title-underline"></div>
      </div>

      <div className="resume-master-container">
        
        {/* HEADER / ABOUT ME */}
        <div className="resume-card profile-card">
          <div className="profile-header">
            {/* Make sure you have your profile picture saved at this path in your public folder */}
            <img src="/images/profile.jpeg" alt="Carla Jem Banzuela" className="profile-avatar" />
            <div className="profile-titles">
              <h3>Carla Jem R. Banzuela</h3>
              <h4>Computer Engineering Student</h4>
              <div className="contact-badges">
                <span>📍 Tanauan City, Batangas</span>
                <span>📧 banzuelacarlajem@gmail.com</span>
                <span>📞 0949 377 4246</span>
              </div>
            </div>
          </div>
          <div className="profile-summary">
            <p>
              As a dedicated Computer Engineering student with a strong foundation in mathematics and programming, 
              I actively apply my skills through academic projects and extracurricular activities. I have experience 
              in tutoring, participating in math competitions, and contributing to creative projects like musical plays 
              and roleplays. I'm passionate about blending technical knowledge with innovative ideas and look forward 
              to gaining hands-on experience in the field.
            </p>
          </div>
        </div>

        <div className="resume-grid-detailed">
          
          {/* LEFT COLUMN: EDUCATION & EXPERIENCE */}
          <div className="resume-column">
            
            {/* EDUCATION */}
            <div className="resume-card">
              <h3 className="card-heading">Education</h3>
              <div className="timeline">
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">August 2023 - Present</div>
                  <h4 className="timeline-title">Bachelor of Science in Computer Engineering</h4>
                  <h5 className="timeline-subtitle">First Asia Institute of Technology and Humanities</h5>
                  <ul className="timeline-details">
                    <li><strong>President's Lister:</strong> Consistently recognized from 1st year to 2nd year, demonstrating strong academic performance.</li>
                  </ul>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-date">June 2017 - June 2023</div>
                  <h4 className="timeline-title">High School Diploma</h4>
                  <h5 className="timeline-subtitle">Tanauan City Integrated High School</h5>
                  <ul className="timeline-details">
                    <li><strong>Academic Excellence:</strong> Achieved High Honors in Junior High School and Honors in Senior High School.</li>
                    <li><strong>Special Awards:</strong> Recognized for Outstanding Performance in Arts in Grade 12 (2023).</li>
                  </ul>
                </div>

              </div>
            </div>

            {/* EXPERIENCE */}
            <div className="resume-card">
              <h3 className="card-heading">Experience</h3>
              <div className="timeline">
                
                <div className="timeline-item">
                  <div className="timeline-dot highlight-dot"></div>
                  <div className="timeline-date">April 2025 - Present</div>
                  <h4 className="timeline-title">Facebook Virtual Assistant</h4>
                  <h5 className="timeline-subtitle">CAM Connectivity Philippines</h5>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot highlight-dot"></div>
                  <div className="timeline-date">Nov 2025 - Nov 2025</div>
                  <h4 className="timeline-title">Short-Form Video Editor (Gig)</h4>
                  <h5 className="timeline-subtitle">Freelance</h5>
                </div>

                <div className="timeline-item">
                  <div className="timeline-dot highlight-dot"></div>
                  <div className="timeline-date">April 2023 - May 2023</div>
                  <h4 className="timeline-title">Immersionist</h4>
                  <h5 className="timeline-subtitle">Industry Immersion Program</h5>
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: LEADERSHIP, SKILLS & DOWNLOAD */}
          <div className="resume-column">
            
            {/* LEADERSHIP & EXTRACURRICULAR */}
            <div className="resume-card">
              <h3 className="card-heading">Leadership & Extracurriculars</h3>
              <div className="activity-list">
                
                <div className="activity-item">
                  <h4>Treasurer <span>(FAITH Computer Engineering Society)</span></h4>
                  <p>Currently serving and effectively managing financial responsibilities while contributing to the organization's growth and activities.</p>
                </div>

                <div className="activity-item">
                  <h4>Co-Chairman <span>(COMELEC)</span></h4>
                  <p>Served from 2021 to 2023, organizing and overseeing student electoral processes.</p>
                </div>

                <div className="activity-item">
                  <h4>President <span>(YES-O Club)</span></h4>
                  <p>Served from 2020 to 2021, leading youth environmental initiatives and science-oriented programs.</p>
                </div>

                <div className="activity-item">
                  <h4>Sports Writer & Media Club Member <span>(Journalism)</span></h4>
                  <p>Actively participated as a member of the Media Club and contributed as a Sports Writer in Journalism from 2017 to 2023.</p>
                </div>

              </div>
            </div>

            {/* SKILLS & LANGUAGES */}
            <div className="resume-card">
              <h3 className="card-heading">Skills & Languages</h3>
              
              <div className="skills-group">
                <h4 className="skills-subheading">Core Competencies</h4>
                <div className="badges-container">
                  <span className="skill-badge">Problem Solving</span>
                  <span className="skill-badge">Critical Thinking</span>
                  <span className="skill-badge">Adaptability</span>
                  <span className="skill-badge">Attention to Detail</span>
                  <span className="skill-badge">Organized</span>
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-subheading">Work Ethics</h4>
                <div className="badges-container">
                  <span className="skill-badge">Teamwork</span>
                  <span className="skill-badge">Meeting Deadlines</span>
                </div>
              </div>

              <div className="skills-group">
                <h4 className="skills-subheading">Languages</h4>
                <div className="badges-container">
                  <span className="lang-badge">Filipino</span>
                  <span className="lang-badge">English</span>
                </div>
              </div>
            </div>

            {/* DOWNLOAD BUTTON */}
            <div className="resume-actions-card">
              <a 
                href="/Carla Banzuela_resume.pdf" 
                download="Carla Banzuela_Resume.pdf" 
                className="btn-download-massive"
              >
                📥 Download Full PDF Resume
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;