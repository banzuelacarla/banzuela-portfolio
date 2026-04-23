import React, { useState } from 'react';

const Leadership = () => {
  const leadershipRoles = [
    {
      id: 1,
      role: "Student Government Council",
      organization: "Class, SPG, SSG & COMELEC",
      year: "2011 - 2023",
      description: "An extensive 12-year track record in student governance, consistently elected to top executive positions from the classroom level all the way up to the Division level.",
      initiatives: [
        "Class President: Consistently elected from elementary through high school (2011-2023).",
        "COMELEC Chairman: Directed transparent student elections for two terms (2021-2022, 2022-2023).",
        "Supreme Student Government (SSG) Batch President: Led batch initiatives and representation (2019-2020).",
        "Supreme Pupil Government (SPG) - Division Level President: Served two consecutive terms representing the entire division (2015-2016, 2016-2017).",
        "Supreme Pupil Government (SPG) - District Level President: Served two consecutive terms (2015-2016, 2016-2017).",
        "Supreme Pupil Government (SPG) - School Level: Served as President for two terms (2015-2016, 2016-2017) and previously as Treasurer (2014-2015)."
      ]
    },
    {
      id: 2,
      role: "Collegiate & Academic Org Leader",
      organization: "ICpEP, FAITH CpE & Math Club",
      year: "2017 - 2026",
      description: "Leading academic and engineering organizations to foster community, enhance technical skills, and manage collegiate resources efficiently.",
      initiatives: [
        "Institute of Computer Engineers of the Philippines (ICpEP) FAITH Chapter President: Currently leading the chapter's operations and student engagement (2025-2026).",
        "FAITH Computer Engineering Treasurer: Managed financial operations, budget allocation, and fund collections (2024-2025).",
        "Math Club President: Organized academic events, competitions, and initiatives for math enthusiasts for two consecutive terms (2017-2018, 2018-2019)."
      ]
    },
    {
      id: 3,
      role: "Editor-in-Chief & President",
      organization: "Media Club & YES-O",
      year: "2019 - 2023",
      description: "Spearheaded campus journalism initiatives and led environmental campaigns to promote awareness, truth, and ecological sustainability.",
      initiatives: [
        "Media Club Editor-in-Chief: Directed editorial content, managed publishing, and led campus journalists across three academic years (2019-2020, 2021-2022, 2022-2023).",
        "Youth for Environment in Schools Organization (YES-O) President: Initiated green campaigns and ecological awareness projects for two consecutive terms (2021-2022, 2022-2023)."
      ]
    },
    {
      id: 4,
      role: "Cheerdance Captain",
      organization: "School Athletics & Spirit Squad",
      year: "2014 - 2017",
      description: "Choreographed routines, managed team practices, and built a highly cohesive and spirited cheerdance squad for competitive performances.",
      initiatives: [
        "Team Captain (2016-2017): Led the squad in their final competitive year.",
        "Team Captain (2015-2016): Developed performance choreography and ensured synchronized execution.",
        "Team Captain (2014-2015): Fostered discipline, teamwork, physical endurance, and high morale among new team members."
      ]
    }
  ];

  // State to track which tab is currently active
  const [activeTab, setActiveTab] = useState(leadershipRoles[0]);

  return (
    <section id="leadership" className="leadership-section">
      <div className="section-header">
        <h2 className="section-title">Leadership & Influence</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">Over a decade of guiding teams, representing students, and managing impactful organizations.</p>
      </div>

      <div className="leadership-container">
        
        {/* Left Side: The Interactive Tabs */}
        <div className="leadership-tabs">
          {leadershipRoles.map((item) => (
            <button
              key={item.id}
              className={`tab-btn ${activeTab.id === item.id ? 'active-tab' : ''}`}
              onClick={() => setActiveTab(item)}
            >
              <span className="tab-role">{item.role}</span>
              <span className="tab-org">{item.organization}</span>
            </button>
          ))}
        </div>

        {/* Right Side: The Content Area */}
        <div className="leadership-content premium-glass">
          <div className="content-header">
            <h3 className="content-role">{activeTab.role}</h3>
            <span className="content-year">{activeTab.year}</span>
          </div>
          <h4 className="content-org">@ {activeTab.organization}</h4>
          
          <p className="content-desc">{activeTab.description}</p>
          
          <div className="content-initiatives">
            <h5>Detailed Timeline & Roles:</h5>
            <ul>
              {activeTab.initiatives.map((init, index) => {
                // Bold the title part of the initiative (everything before the colon) for better scannability
                const [title, ...rest] = init.split(':');
                return (
                  <li key={index}>
                    <span className="bullet-icon">✦</span> 
                    {rest.length > 0 ? (
                      <>
                        <strong>{title}:</strong>{rest.join(':')}
                      </>
                    ) : (
                      init
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Leadership;