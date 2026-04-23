import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Education from './Education';
import Skills from './Skills';  
import Projects from './Projects';  
import Achievements from './Achievements';
import Competitions from './Competitions';
import Leadership from './Leadership';
import Interests from './Interests'; 
import Resume from './Resume'; 
import Contact from './Contact';
import Footer from './Footer'; // <-- Imported your new Footer here!

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar stays outside Routes so it appears at the top of every page */}
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/education" element={<Education />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/competitions" element={<Competitions />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/interests" element={<Interests />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer stays outside Routes so it appears at the bottom of every page */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;