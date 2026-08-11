
// Agar file ka naam AboutUs.css hai:
import "./AboutUs.css";

const AboutUs = () => {
  const coreSkills = [
    { 
      name: 'Frontend Architecture', 
      items: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 & CSS3'] 
    },
    { 
      name: 'Backend & Databases', 
      items: ['Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'] 
    },
    { 
      name: 'Tools & Performance', 
      items: ['Git / GitHub', 'Vite', 'Responsive UI/UX', 'Core Web Vitals', 'Vercel / Netlify'] 
    }
  ];

  return (
    <section className="about-container" id="about">
      <div className="about-bg-glow"></div>

      <div className="about-content-wrapper">
        <div className="about-header">
          <span className="about-subtitle-badge">01 . My Background</span>
          <h2 className="about-main-title">About <span className="text-gradient-purple">Us</span></h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-grid">
          {/* Left Bio Section */}
          <div className="about-left-block">
            <h3 className="bio-lead-text">
              Building interactive, pixel-perfect, and modern <span className="highlight-cyan">Frontend Experiences</span>.
            </h3>
            
            <p className="bio-paragraph">
              I am <strong>Safi Khan</strong>, a Full-Stack Web Developer with a strong core focus on <strong>Frontend Engineering</strong>. I specialize in turning complex designs and wireframes into clean, interactive, and high-performance web applications.
            </p>

            <p className="bio-paragraph">
              My main expertise lies in <strong>React.js and Next.js</strong>, where I build scalable component-based architectures. On the styling side, I use <strong>Tailwind CSS, CSS3, and HTML5</strong> to create mobile-first, responsive layouts that render smoothly across all device screens.
            </p>

            <p className="bio-paragraph">
              When it comes to frontend development, I focus on the details:
            </p>

            {/* Custom Highlight Container (NO UL/LI DEFAULT DOTS) */}
            <div className="frontend-custom-list">
              <div className="custom-list-item">
                <span className="skill-bullet-arrow">▹</span>
                <span><strong className="white-bold">Component Architecture:</strong> Writing clean, reusable React/Next.js components.</span>
              </div>
              <div className="custom-list-item">
                <span className="skill-bullet-arrow">▹</span>
                <span><strong className="white-bold">Responsive UI/UX:</strong> Crafting layouts that look perfect on mobile, tablet, and desktop.</span>
              </div>
              <div className="custom-list-item">
                <span className="skill-bullet-arrow">▹</span>
                <span><strong className="white-bold">Speed & Optimization:</strong> Optimizing images, code-splitting, and boosting Core Web Vitals for instant load times.</span>
              </div>
              <div className="custom-list-item">
                <span className="skill-bullet-arrow">▹</span>
                <span><strong className="white-bold">API Integration:</strong> Seamlessly connecting frontend interfaces with backend REST APIs.</span>
              </div>
            </div>

            <p className="bio-paragraph emphasis-text">
              Along with frontend, I work with Node.js, Express, and MongoDB to build complete full-stack web solutions when needed.
            </p>
          </div>

          {/* Right Skills Dashboard */}
          <div className="about-right-block">
            <div className="skills-card-wrapper">
              <div className="skills-card-header">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
                <h4>Technical Weaponry & Stack</h4>
              </div>
              
              <div className="skills-sub-grid">
                {coreSkills.map((category, index) => (
                  <div key={index} className="skill-category-box">
                    <h5 className="category-title">{category.name}</h5>
                    <div className="skill-list-items">
                      {category.items.map((skill, sIndex) => (
                        <div key={sIndex} className="skill-item">
                          <span className="skill-bullet-arrow">▹</span> {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;