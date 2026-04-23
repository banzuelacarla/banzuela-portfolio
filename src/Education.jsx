import React from 'react';

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="section-header">
        <h2 className="section-title">Academic Journey</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">My formal education and academic distinctions.</p>
      </div>

      <div className="edu-timeline-container">
        <div className="edu-timeline-line"></div>

        {/* College */}
        <div className="edu-timeline-block">
          <div className="edu-timeline-marker">
            <div className="marker-core"></div>
          </div>
          <div className="edu-timeline-content premium-glass">
            <div className="edu-content-header">
              <div className="edu-titles">
                <span className="edu-badge">Higher Education</span>
                <h3 className="edu-degree">College</h3>
                <h4 className="edu-school">First Asia Institute of Technology and Humanities (FAITH)</h4>
              </div>
              <div className="edu-date-box">
                <span className="date-text">Aug 2023</span>
                <span className="date-separator">-</span>
                <span className="date-text highlight">Present</span>
              </div>
            </div>
            
            <div className="edu-content-body">
              <div className="edu-detail-group">
                <h5>🏆 Academic Distinctions</h5>
                <ul>
                  <li><strong>President's Lister:</strong> Consistently recognized for outstanding academic performance from 1st Year to 2nd Year.</li>
                </ul>
              </div>
              <div className="edu-detail-group">
                <h5>📚 Core Focus Areas</h5>
                <div className="edu-tags">
                  <span>Hardware-Software Integration</span>
                  <span>Digital Logic Design</span>
                  <span>Programming Logic</span>
                  <span>Engineering Mathematics</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Senior High School */}
        <div className="edu-timeline-block">
          <div className="edu-timeline-marker">
            <div className="marker-core"></div>
          </div>
          <div className="edu-timeline-content premium-glass">
            <div className="edu-content-header">
              <div className="edu-titles">
                <span className="edu-badge secondary">Secondary Education</span>
                <h3 className="edu-degree">Senior High School</h3>
                <h4 className="edu-school">Tanauan City Integrated High School</h4>
              </div>
              <div className="edu-date-box">
                <span className="date-text">Jun 2021</span>
                <span className="date-separator">-</span>
                <span className="date-text">Jun 2023</span>
              </div>
            </div>
            
            <div className="edu-content-body">
              <div className="edu-detail-group">
                <h5>🏆 Honors & Awards</h5>
                <ul>
                  <li><strong>Academic Excellence:</strong> Graduated with Honors.</li>
                  <li><strong>Special Recognition:</strong> Awarded for Outstanding Performance in Arts (Grade 12, 2023).</li>
                </ul>
              </div>
              <div className="edu-detail-group">
                <h5>💡 Key Extracurriculars</h5>
                <p className="edu-subtext">Active participation in Journalism (Sports Writer) and Student Government (COMELEC).</p>
              </div>
            </div>
          </div>
        </div>

        {/* Junior High School */}
        <div className="edu-timeline-block">
          <div className="edu-timeline-marker">
            <div className="marker-core"></div>
          </div>
          <div className="edu-timeline-content premium-glass">
            <div className="edu-content-header">
              <div className="edu-titles">
                <span className="edu-badge secondary">Secondary Education</span>
                <h3 className="edu-degree">Junior High School</h3>
                <h4 className="edu-school">Tanauan City Integrated High School</h4>
              </div>
              <div className="edu-date-box">
                <span className="date-text">Jun 2017</span>
                <span className="date-separator">-</span>
                <span className="date-text">Jun 2021</span>
              </div>
            </div>
            
            <div className="edu-content-body">
              <div className="edu-detail-group">
                <h5>🏆 Honors & Awards</h5>
                <ul>
                  <li><strong>Academic Excellence:</strong> Graduated with High Honors.</li>
                </ul>
              </div>
              <div className="edu-detail-group">
                <h5>💡 Key Extracurriculars</h5>
                <p className="edu-subtext">Active participation in Campus Journalism and YES-O Leadership.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Elementary */}
        <div className="edu-timeline-block">
          <div className="edu-timeline-marker">
            <div className="marker-core"></div>
          </div>
          <div className="edu-timeline-content premium-glass">
            <div className="edu-content-header">
              <div className="edu-titles">
                <span className="edu-badge secondary">Primary Education</span>
                <h3 className="edu-degree">Elementary</h3>
                <h4 className="edu-school">Tanauan North Central School</h4>
              </div>
              <div className="edu-date-box">
                <span className="date-text">Jun 2011</span>
                <span className="date-separator">-</span>
                <span className="date-text">Jun 2017</span>
              </div>
            </div>
            
            <div className="edu-content-body">
              <div className="edu-detail-group">
                <h5>🏆 Honors & Awards</h5>
                <ul>
                  <li><strong>Academic Excellence:</strong> Graduated with Honors.</li>
                  <li><strong>Special Recognition:</strong> Consistent MTAP Math Challenger, Journalist of the Year, Leadership Award, and Dancer of the Year.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;