import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // REMEMBER TO REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS!
    emailjs.sendForm(
      'service_ga43idk',    // e.g., 'service_a1b2c3d'
      'template_c4kmg0l',   // e.g., 'template_x9y8z7w'
      form.current, 
      'hJSzMR2PbhBSZtpHF'     // e.g., 'aBcDeFgHiJkLmNoP'
    )
    .then((result) => {
        console.log('Success:', result.text);
        setIsSent(true);
        setIsError(false);
        e.target.reset(); // Clear the form
        setTimeout(() => setIsSent(false), 5000); 
    }, (error) => {
        console.error('Failed:', error.text);
        setIsError(true);
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">Interested in working together? Let's connect.</p>
      </div>

      <div className="contact-wrapper">
        
        {/* Left Side: Contact Info & Socials */}
        <div className="contact-info-card premium-glass">
          <div className="info-header">
            <h3>Contact Information</h3>
            <p>Feel free to reach out for collaborations, internships, or just a friendly chat!</p>
          </div>

          <div className="info-list">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div className="info-text">
                <strong>Location</strong>
                <span>Tanauan City, Batangas</span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📧</span>
              <div className="info-text">
                <strong>Email Address</strong>
                <span>banzuelacarlajem@gmail.com</span>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div className="info-text">
                <strong>Phone Number</strong>
                <span>0949 377 4246</span>
              </div>
            </div>
          </div>

          <div className="social-connect">
            <h4>Professional Profiles</h4>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/carla-jem-banzuela-b10189357/" target="_blank" rel="noreferrer" className="social-btn">
                <i className="fab fa-linkedin-in"></i> LinkedIn
              </a>
              <a href="https://github.com/banzuelacarlajem-commits" target="_blank" rel="noreferrer" className="social-btn">
                <i className="fab fa-github"></i> GitHub
              </a>
              <a href="https://www.facebook.com/carlajembnzl/" target="_blank" rel="noreferrer" className="social-btn">
                <i className="fab fa-facebook-f"></i> Facebook
              </a>
              <a href="https://www.onlinejobs.ph/jobseekers/info/4060724" target="_blank" rel="noreferrer" className="social-btn">
                <i className="fas fa-briefcase"></i> OnlineJobs.ph
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: The Contact Form */}
        <div className="contact-form-card premium-glass">
          {/* We add the ref={form} here so EmailJS can read it */}
          <form ref={form} onSubmit={handleSubmit} className="contact-form">
            <h3>Send a Message</h3>
            
            <div className="form-group">
              <label htmlFor="user_name">Full Name</label>
              {/* Note the name="user_name" attribute! */}
              <input type="text" id="user_name" name="user_name" placeholder="Name" required />
            </div>

            <div className="form-group">
              <label htmlFor="user_email">Email Address</label>
              <input type="email" id="user_email" name="user_email" placeholder="email@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Internship Opportunity" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Hello Carla, I would like to discuss..." required></textarea>
            </div>

            <button type="submit" className="btn-submit-form">
              ✈️ Send Message
            </button>

            {isSent && (
              <div className="success-message">
                ✅ Thank you! Your message has been sent successfully.
              </div>
            )}
            {isError && (
              <div className="success-message" style={{backgroundColor: '#f8d7da', color: '#721c24', borderColor: '#f5c6cb'}}>
                ❌ Oops! Something went wrong. Please try again.
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;