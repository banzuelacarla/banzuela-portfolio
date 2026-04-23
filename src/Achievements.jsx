import React, { useState } from 'react';

const Achievements = () => {
  // State to track which years are currently open/expanded
  const [expandedYears, setExpandedYears] = useState([]);

  // Toggle function to open or close a specific year
  const toggleYear = (yearId) => {
    if (expandedYears.includes(yearId)) {
      setExpandedYears(expandedYears.filter(id => id !== yearId)); // Close it
    } else {
      setExpandedYears([...expandedYears, yearId]); // Open it
    }
  };

  const getAwardIcon = (award) => {
    const text = award.toLowerCase();
    if (text.includes("president") || text.includes("dean")) return "🌟";
    if (text.includes("rank") || text.includes("outstanding")) return "🏆";
    if (text.includes("honor")) return "🏅";
    if (text.includes("math") || text.includes("mtap") || text.includes("mathraton")) return "🧮";
    if (text.includes("writ") || text.includes("publish") || text.includes("journalis")) return "✍️";
    if (text.includes("film")) return "🎬";
    if (text.includes("danc")) return "💃";
    if (text.includes("leader")) return "👑";
    if (text.includes("spell")) return "🔤";
    if (text.includes("arts")) return "🎨";
    return "✨"; 
  };

  const academicData = [
    {
      level: "Elementary",
      icon: "🎒",
      records: [
        { year: "2011 - 2012", awards: ["With Honors", "1st Place - Mathraton District Level", "2nd Place - Mathraton Division Level", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level", "1st Place - Spelling Bee Contest"] },
        { year: "2012 - 2013", awards: ["With Honors", "1st Place - Mathraton District Level", "3rd Place - Mathraton Division Level", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level"] },
        { year: "2013 - 2014", awards: ["With Honors", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level"] },
        { year: "2014 - 2015", awards: ["With Honors", "Journalist of the Year", "Dancer of the Year", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level", "1st Place - Desktop Collaborative Publishing Sports Section District Level", "3rd Place - Desktop Collaborative Publishing Sports Section Division Level"] },
        { year: "2015 - 2016", awards: ["With Honors", "Journalist of the Year", "Dancer of the Year", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level", "1st Place - Sports Writing Filipino District Level", "1st Place - Sports Writing Filipino Division Level", "Participant - Regional School's Press Conference"] },
        { year: "2016 - 2017", awards: ["With Honors", "Leadership Award", "Journalist of the Year", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level", "1st Place - Sports Writing Filipino District Level", "1st Place - Sports Writing Filipino Division Level", "Participant - Regional School's Press Conference"] }
      ]
    },
    {
      level: "Junior High School",
      icon: "🏫",
      records: [
        { year: "2017 - 2018", awards: ["With Honors", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level"] },
        { year: "2018 - 2019", awards: ["With Honors", "1st Place - MTAP DepEd Math Challenge District Level", "1st Place - MTAP DepEd Math Challenge Division Level"] },
        { year: "2019 - 2020", awards: ["With Honors", "1st Place - Online Publishing Photojournalism District Level", "1st Place - Online Publishing Photojournalism Division Level", "1st Place - Online Publishing Sports Section Division Level", "2nd Place - Online Publishing Sports Section Division Level"] },
        { year: "2020 - 2021", awards: ["With High Honors"] }
      ]
    },
    {
      level: "Senior High School",
      icon: "🎓",
      records: [
        { year: "2021 - 2022", awards: ["With High Honors", "1st Place - Sports Writing English District Level", "1st Place - Sports Writing English Division Level", "Participant - Regional School's Press Conference", "Karibok ang Tuktok Top 10 Shortlisted Film - Film Editor & Director"] },
        { year: "2022 - 2023", awards: ["With Honors", "Outstanding Performance Award in Arts", "1st Place - Sports Writing English District Level", "1st Place - Sports Writing English Division Level", "Participant - Regional School's Press Conference"] }
      ]
    },
    {
      level: "College",
      icon: "🏛️",
      records: [
        { year: "2023 - 2024", awards: ["President's Lister - 1st Semester", "President's Lister - 2nd Semester", "Rank 3 - Qualifying Examination"] },
        { year: "2024 - 2025", awards: ["President's Lister - 1st Semester", "President's Lister - 2nd Semester", "Outstanding Second Year - BSCpE"] },
        { year: "2025 - 2026", awards: ["Dean's Lister - 1st Semester"] }
      ]
    }
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="section-header">
        <h2 className="section-title">Academic Achievements</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">Click on a year to reveal the awards!</p>
      </div>

      <div className="timeline-container">
        {academicData.map((school, index) => (
          <div key={index} className="timeline-level premium-glass">
            
            <div className="level-banner">
              <div className="level-icon-large">{school.icon}</div>
              <h3>{school.level}</h3>
            </div>
            
            <div className="timeline-track">
              {school.records.map((record, idx) => {
                const yearId = `${school.level}-${record.year}`;
                const isExpanded = expandedYears.includes(yearId);

                return (
                  <div key={idx} className="timeline-item">
                    
                    {/* The Clickable Year Header */}
                    <div 
                      className="timeline-year-clickable" 
                      onClick={() => toggleYear(yearId)}
                    >
                      <div className={`timeline-dot ${isExpanded ? "dot-active" : ""}`}></div>
                      <span className={`timeline-year-badge ${isExpanded ? "badge-active" : ""}`}>
                        {record.year}
                        <span className={`chevron-icon ${isExpanded ? "chevron-open" : ""}`}>
                          ▼
                        </span>
                      </span>
                    </div>

                    {/* The Hidden/Revealed Awards */}
                    {isExpanded && (
                      <div className="award-tags-container fade-in">
                        {record.awards.map((award, i) => (
                          <span 
                            key={i} 
                            className={`award-badge ${(award.includes("Honor") || award.includes("Lister")) ? "honor-badge" : ""}`}
                          >
                            <span className="badge-icon">{getAwardIcon(award)}</span>
                            {award}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;