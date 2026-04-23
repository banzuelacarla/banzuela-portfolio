import React from 'react';

const Projects = () => {
  const projectData = [
    {
      id: 1,
      title: "Multicore Platform via Open RISC-V",
      category: "Hardware Architecture & Co-Design",
      description: "A specialized hardware-software architecture addressing cache coherence in multicore systems. Integrated a Temporary Caching Unit (TCU) within an NoC framework, yielding a 37% performance improvement for deep neural networks.",
      tech: ["RISC-V", "C/C++", "Verilog HDL", "System-on-Chip (SoC)"],
      link: "https://docs.google.com/document/d/1NwSk0miZae74FCxiVp-zFIrrI05pYjaB/edit?usp=sharing&ouid=110846037026496304740&rtpof=true&sd=true", 
      image: "💾" 
    },
    {
      id: 2,
      title: "SmartPaw: Automatic Pet Feeding System",
      category: "IoT & Embedded Systems",
      description: "An owner-controlled, microcontroller-based smart feeder. Features a 1kg load cell for gram-level precision, integrated with a mobile interface for remote scheduling, customized portion control, and real-time notifications.",
      tech: ["Microcontroller", "C++", "HX711 Module", "Mobile UI", "IoT"],
      link: "https://docs.google.com/document/d/1y_Hk1k0DnDxHcy-fZhWaht6-H1guUb19/edit?usp=sharing&ouid=110846037026496304740&rtpof=true&sd=true",
      image: "🐾"
    },
    {
      id: 3,
      title: "VisionPath: Road Sign AI for the Visually Impaired",
      category: "Computer Vision & AI",
      description: "An assistive technology platform that classifies road signs through real-time image recognition. Utilizes the YOLO framework and provides instant auditory feedback to enhance the mobility and safety of visually impaired users.",
      tech: ["Python", "YOLO", "OpenCV", "NumPy", "pyttsx3"],
      link: "https://docs.google.com/document/d/15AzZ8gsvfn96poPrNsOb8UEGuBsn86Zn5WTEVtUaiBA/edit?usp=sharing",
      image: "👁️‍🗨️"
    },
    {
      id: 4,
      title: "FPGA-Based Intersection Traffic System",
      category: "Digital Logic & FPGA Design",
      description: "A smart traffic control system utilizing a 7-state Moore Finite State Machine (FSM). Features dynamic right-of-way allocation based on vehicle density, hardware-level edge detection for pedestrian overrides, and 7-segment display integration.",
      tech: ["Verilog HDL", "FPGA", "Finite State Machines", "Digital Logic"],
      link: "https://docs.google.com/document/d/1lu6uML9ypFWD_HOacZo_QBqDhhDTpvFp/edit?usp=sharing&ouid=110846037026496304740&rtpof=true&sd=true",
      image: "🚦"
    },
    {
      id: 5,
      title: "SONIC CLARITY: Sound Filtering Output",
      category: "Digital Signal Processing (DSP)",
      description: "An offline audio enhancement application built to solve noise degradation. Features advanced noise suppression, dynamic equalization for tonal correction, and visual analysis of frequency spectra with minimal processing latency.",
      tech: ["Python", "SciPy", "Matplotlib", "PyQt6", "DSP"],
      link: "https://docs.google.com/document/d/18sx7WbbiteUTLvuaU_n9H7_U954aTjmt/edit?usp=sharing&ouid=110846037026496304740&rtpof=true&sd=true",
      image: "🎛️"
    },
    {
      id: 6,
      title: "Smart Streetlight ABV Controller",
      category: "Hardware Verification",
      description: "Designed and verified a smart streetlight system that dynamically adjusts brightness based on motion and ambient light. Utilized Assertion-Based Verification (ABV) on EDA Playground to rigorously test circuit behavior.",
      tech: ["Verilog", "EDA Playground", "Assertion-Based Verification"],
      link: "https://docs.google.com/document/d/1mvMrr3JRbugJkDOL66w8qFccHZ74dePh/edit?usp=sharing&ouid=110846037026496304740&rtpof=true&sd=true",
      image: "💡"
    },
    {
      id: 7,
      title: "Real-Time Chord Synthesis & FFT Analysis",
      category: "DSP & GUI Development",
      description: "An interactive educational platform for digital sound synthesis. Allows users to generate musical chords, visualize time-domain waveforms, and analyze frequency components in real-time using the Fast Fourier Transform (FFT).",
      tech: ["Python", "NumPy", "SciPy", "SoundDevice", "PyQt6"],
      link: "https://docs.google.com/document/d/1vGxWv-bayA8yxrSdoaytly108HWY-yzj/edit?usp=sharing&ouid=110846037026496304740&rtpof=true&sd=true",
      image: "🎹"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Technical Projects</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">A showcase of hardware architectures, embedded systems, and digital processing platforms I've engineered.</p>
      </div>

      <div className="projects-container">
        {projectData.map((project) => (
          <div key={project.id} className="project-card premium-glass">
            <div className="project-visual">
              <span className="project-emoji" role="img" aria-label={project.title}>
                {project.image}
              </span>
            </div>
            <div className="project-info">
              <span className="project-cat">{project.category}</span>
              <h3 className="project-name">{project.title}</h3>
              <p className="project-text">{project.description}</p>
              <div className="project-tech-stack">
                {project.tech.map((t, index) => (
                  <span key={index} className="tech-pill">{t}</span>
                ))}
              </div>
              <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                View Project Details <span>→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;