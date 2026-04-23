import React, { useState } from 'react';

const Competitions = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [flippedCards, setFlippedCards] = useState([]);

  // The interactive filter categories
  const filters = ['All', 'Mathematics', 'Journalism', 'Arts & Film', 'Technology'];

  const competitionData = [
    {
      id: 1,
      title: "Regional School's Press Conference",
      category: "Journalism",
      icon: "🎤",
      role: "Sports Writer & Photojournalist",
      level: "Regional & Division Level",
      description: "Competed against top campus journalists across the region in high-pressure writing and publishing events.",
      achievements: ["1st Place - Sports Writing (English & Filipino)", "1st Place - Online Publishing Photojournalism", "Participant - Regional Level"]
    },
    {
      id: 2,
      title: "MTAP DepEd Math Challenge",
      category: "Mathematics",
      icon: "🧮",
      role: "Mathlete",
      level: "Division Level",
      description: "Represented the school in complex mathematical problem-solving competitions requiring rapid calculation and deep analytical skills.",
      achievements: ["Consistent 1st Place - District Level (2011-2019)", "Consistent 1st Place - Division Level (2011-2019)"]
    },
    {
      id: 3,
      title: "Mathraton",
      category: "Mathematics",
      icon: "📐",
      role: "Competitor",
      level: "Division Level",
      description: "A fast-paced mathematics marathon testing endurance and accuracy in solving advanced mathematical equations.",
      achievements: ["1st Place - District Level", "2nd & 3rd Place - Division Level"]
    },
    {
      id: 4,
      title: "Karibok ang Tuktok Film Festival",
      category: "Arts & Film",
      icon: "🎬",
      role: "Film Editor & Director",
      level: "Regional/City Level",
      description: "Directed and edited a short film, managing the creative process from storyboarding to final post-production cuts.",
      achievements: ["Top 10 Shortlisted Film", "Outstanding Performance Award in Arts"]
    },
    {
      id: 5,
      title: "Desktop & Online Publishing",
      category: "Technology",
      icon: "💻",
      role: "Sports Section Layout & Writer",
      level: "Division Level",
      description: "Combined technical layout skills with journalism to design and publish competitive digital news platforms under severe time limits.",
      achievements: ["1st Place - Online Publishing Sports Section", "1st Place - Desktop Collaborative Publishing"]
    },
    {
      id: 6,
      title: "Spelling Bee Contest",
      category: "Journalism", 
      icon: "🔤",
      role: "Competitor",
      level: "School/District Level",
      description: "Demonstrated advanced vocabulary and linguistic accuracy in competitive spelling bees.",
      achievements: ["1st Place Champion"]
    }
  ];

  // Filter the data based on the selected category
  const filteredData = activeFilter === 'All' 
    ? competitionData 
    : competitionData.filter(item => item.category === activeFilter);

  // Toggle the 3D flip state of a card
  const toggleFlip = (id) => {
    if (flippedCards.includes(id)) {
      setFlippedCards(flippedCards.filter(cardId => cardId !== id));
    } else {
      setFlippedCards([...flippedCards, id]);
    }
  };

  return (
    <section id="competitions" className="competitions-section">
      <div className="section-header">
        <h2 className="section-title">Competitive Arena</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">A showcase of my major competitions, battles, and creative challenges.</p>
      </div>

      {/* Interactive Filters */}
      <div className="filter-container">
        {filters.map(filter => (
          <button 
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active-filter' : ''}`}
            onClick={() => {
              setActiveFilter(filter);
              setFlippedCards([]); // Reset flips when changing filters
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* 3D Flip Card Grid */}
      <div className="comp-grid">
        {filteredData.map((comp) => {
          const isFlipped = flippedCards.includes(comp.id);

          return (
            <div 
              key={comp.id} 
              className={`comp-card ${isFlipped ? 'is-flipped' : ''}`}
              onClick={() => toggleFlip(comp.id)}
            >
              <div className="comp-card-inner">
                
                {/* FRONT OF CARD (Removed premium-glass to fix glitch) */}
                <div className="comp-card-front">
                  <div className="comp-icon">{comp.icon}</div>
                  <span className="comp-category-badge">{comp.category}</span>
                  <h3 className="comp-title">{comp.title}</h3>
                  <div className="comp-role">
                    <strong>Role:</strong> {comp.role}
                  </div>
                  <p className="comp-hint">Click to reveal details ↻</p>
                </div>

                {/* BACK OF CARD (Removed premium-glass to fix glitch) */}
                <div className="comp-card-back">
                  <h4 className="back-title">The Details</h4>
                  <p className="comp-desc">{comp.description}</p>
                  
                  <div className="comp-achievements-list">
                    <h5>Key Wins:</h5>
                    {comp.achievements.map((ach, i) => (
                      <span key={i} className="mini-achievement-badge">🏆 {ach}</span>
                    ))}
                  </div>
                  <p className="comp-hint">Click to flip back ↻</p>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Competitions;