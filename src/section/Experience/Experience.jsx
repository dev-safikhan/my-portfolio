import "./Experience.css";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Web Development intern",
      company: "Mangotreetech", // Aap apni exact company ka naam yahan change kar sakte hain
      duration: "6 Months (Dec 2025 - July 2026)",
      location: "Delhi, India (tech)",
      type: "Internship",
      description:
        "Contributed as a Core Frontend Engineer for 6 months, building scalable UI components and enhancing web applications performance.",
      highlights: [
        "Developed responsive web interfaces using React.js, Tailwind CSS, and Next.js.",
        "Optimized website performance and load times, improving Core Web Vitals score by 25%.",
        "Integrated RESTful APIs and collaborated with backend teams to deliver seamless features.",
        "Engineered custom interactive dashboards with cross-browser compatibility.",
      ],
      skills: ["React.js", "Next.js", "Tailwind CSS", "REST APIs", "Git"],
    },
  ];

  const featuredProjects = [
    {
      title: "Vastushikhar.com",
      category: "Full-Stack Web Development",
      tech: "React.js, Node.js, Express, MongoDB, Redux, CSS3",
      desc: "Architected and engineered the complete web platform end-to-end (Frontend + Backend). Designed responsive UI layouts, developed RESTful backend APIs, and integrated database operations for smooth performance.",
    },

    {
      title: "Theoccultsage.com",
      category: "Frontend Development (Mango2Tech)",
      tech: "React.js, JavaScript (ES6+), CSS3, HTML5, Responsive Design",
      desc: "Developed the complete interactive frontend interface while working at MangoTreeTech. Focused on building pixel-perfect, highly responsive UI components, sleek navigation, and optimized cross-browser user experience.",
    },
  ];

  return (
    <section className="experience-container" id="experience">
      {/* Background Ambient Glow */}
      <div className="exp-bg-glow glow-top"></div>
      <div className="exp-bg-glow glow-bottom"></div>

      <div className="exp-content-wrapper">
        {/* Header Section */}
        <div className="exp-header">
          <span className="exp-subtitle-badge"> WORK & JOURNEY</span>
          <h2 className="exp-main-title">
            Professional{" "}
            <span className="text-gradient-purple">Experience</span>
          </h2>
          <div className="title-underline"></div>
          <p className="exp-description">
            A summary of my hands-on industry internship experience, corporate
            exposure, and live website projects I've built.
          </p>
        </div>

        {/* Timeline Work Experience */}
        <div className="experience-timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-card">
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>

              <div className="exp-card-content">
                <div className="exp-card-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">
                      <span className="company-name">{exp.company}</span>
                      <span className="badge-type">{exp.type}</span>
                    </h4>
                  </div>
                  <div className="exp-time-box">
                    <span className="exp-duration">🗓️ {exp.duration}</span>
                    <span className="exp-location">📍 {exp.location}</span>
                  </div>
                </div>

                <p className="exp-summary">{exp.description}</p>

                <ul className="exp-highlights-list">
                  {exp.highlights.map((item, idx) => (
                    <li key={idx} className="highlight-item">
                      <span className="bullet-arrow">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-skills-tags">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Live Projects Highlight Section */}
        <div className="projects-built-section">
          <h3 className="sub-section-title">
            <span>Featured Websites Built</span>
            <div className="sub-title-line"></div>
          </h3>

          <div className="projects-grid">
            {featuredProjects.map((proj, pIdx) => (
              <div key={pIdx} className="project-highlight-card">
                <div className="project-card-top">
                  <span className="proj-category">{proj.category}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </div>
                <h4 className="proj-title">{proj.title}</h4>
                <p className="proj-desc">{proj.desc}</p>
                <div className="proj-tech">{proj.tech}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
