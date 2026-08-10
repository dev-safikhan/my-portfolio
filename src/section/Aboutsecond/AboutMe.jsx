import "./AboutMe.css";

const AboutMe = () => {
  const skillCategories = [
    {
      category: "Frontend Architecture",
      subtitle: "User Interfaces & Client-side Logic",
      skills: [
        {
          name: "React.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        },
        {
          name: "Next.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        },
        {
          name: "JavaScript (ES6+)",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        },
        {
          name: "Tailwind CSS",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        },
        {
          name: "HTML5 / CSS3",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        },
      ],
    },
    {
      category: "Backend & Core Systems",
      subtitle: "Server Logic, Databases & APIs",
      skills: [
        {
          name: "Node.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        },
        {
          name: "Express.js",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-mono.svg",
        },
        {
          name: "MongoDB",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
        },
        {
          name: "RESTful APIs",
          icon: "https://cdn.worldvectorlogo.com/logos/postman.svg",
        },
        {
          name: "Git & Version Control",
          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        },
      ],
    },
  ];

  return (
    <section className="skills-container" id="aboutsecond">
      {/* Premium Ambient Lights */}
      <div className="skills-blur-glow light-left"></div>
      <div className="skills-blur-glow light-right"></div>

      <div className="skills-content-wrapper">
        {/* Section Header */}
        <div className="skills-section-header">
          <span className="skills-mini-tag">Capabilities</span>
          <h2 className="skills-main-title">
            Language <span className="gradient-text-purple"> and Tools</span>
          </h2>
          <div className="skills-header-line"></div>
          <p className="skills-section-desc">
            Pragmatic tools, languages, aur frameworks jinpar meri core command
            hai aur jinhe main robust digital products banane ke liye daily use
            karta hoon.
          </p>
        </div>

        {/* Dynamic Professional Grid */}
        <div className="skills-display-grid">
          {skillCategories.map((group, index) => (
            <div key={index} className="skills-dashboard-card">
              <div className="card-top-indicator"></div>

              <div className="card-meta-info">
                <h3 className="category-main-heading">{group.category}</h3>
                <span className="category-sub-heading">{group.subtitle}</span>
              </div>

              <div className="skills-pills-flex-box">
                {group.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="premium-skill-pill">
                    <div className="icon-wrapper-box">
                      <img
                        src={skill.icon}
                        alt={`${skill.name} official logo`}
                        className="vector-brand-logo-img"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                        loading="lazy"
                      />
                    </div>
                    <span className="skill-title-text">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
