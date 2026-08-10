import  { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './ContactUs.css';

const ContactUs = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // EmailJS Send Function
    emailjs.sendForm(
      'service_opz15fg',   // Step 2 se Service ID yahan daalein
      'template_msaqr3l',  // Step 2 se Template ID yahan daalein
      formRef.current,
      'EoV9GshtKy-TJZaqL'    // Step 2 se Public Key yahan daalein
    )
    .then(() => {
        alert('Success! message has sent.');
        formRef.current.reset(); // Form clear karne ke liye
        setLoading(false);
    }, (error) => {
        alert('Failed to send message: ' + error.text);
        setLoading(false);
    });
  };

  return (
    <section className="contact-container" id="contact">
      <div className="contact-bg-glow glow-1"></div>
      <div className="contact-bg-glow glow-2"></div>

      <div className="contact-content-wrapper">
        <div className="contact-header">
          <span className="contact-subtitle-badge"> GET IN TOUCH</span>
          <h2 className="contact-main-title">
            Let's Build Something <span className="text-gradient-purple">Great Together</span>
          </h2>
          <div className="title-underline"></div>
          <p className="contact-description">
            Have a project in mind, need frontend or full-stack expertise, or just want to connect? Send a message and let's turn your ideas into reality.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Block */}
          <div className="contact-left-info">
            <h3 className="contact-info-title">Contact Details</h3>
            
            <div className="info-cards-wrapper">
              <div className="contact-info-card">
                <div className="info-icon-box purple-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                </div>
                <div className="info-text">
                  <span className="info-label">EMAIL ME</span>
                  <a href="mailto:safi.khan602267@gmail.com" className="info-val">safi.khan602267@gmail.com</a>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="info-icon-box cyan-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="info-text">
                  <span className="info-label">LOCATION</span>
                  <p className="info-val">Delhi, India (Open to Remote)</p>
                </div>
              </div>

              <div className="contact-info-card">
                <div className="info-icon-box green-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <div className="info-text">
                  <span className="info-label">AVAILABILITY</span>
                  <p className="info-val status-green">Available for Freelance & Full-time Roles</p>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <span className="social-label">FOLLOW / CONNECT</span>
              <div className="social-buttons">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="social-btn">
                  <span>GitHub</span> ↗
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn">
                  <span>LinkedIn</span> ↗
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn">
                  <span>Twitter/X</span> ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right Block Form */}
          <div className="contact-right-form">
            <div className="form-card-wrapper">
              <form ref={formRef} className="contact-glass-form" onSubmit={handleSubmit}>
                
                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="user_name">Your Name</label>
                    <div className="input-wrapper">
                      <input 
                        type="text" 
                        id="user_name" 
                        name="user_name" 
                        placeholder="enter your name..." 
                        required 
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="user_email">Your Email</label>
                    <div className="input-wrapper">
                      <input 
                        type="email" 
                        id="user_email" 
                        name="user_email" 
                        placeholder="Enter your Email..." 
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <div className="input-wrapper">
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      placeholder="Project Inquiry / Hiring Opportunity" 
                      required 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <div className="input-wrapper">
                    <textarea 
                      id="message" 
                      name="message" 
                      rows="4" 
                      placeholder="Hi Safi, I'd like to discuss a project with you..."
                      required
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="contact-submit-btn" disabled={loading}>
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                  <svg className="btn-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;