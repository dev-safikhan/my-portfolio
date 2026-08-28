import "./hero.css";
import myProfileImg from "../../assets/my_portfolio.png";

const Hero = () => {
  return (
    <section className="hero-container">
      {/* Background Cinematic Glows */}
      <div className="bg-glow-orb sphere-1"></div>
      <div className="bg-glow-orb sphere-2"></div>

      <div className="hero-content-wrapper">
        {/* Left Side: Professional Content */}
        <div className="hero-left-block">
          <div className="status-badge">
            <span className="status-dot-pulse"></span>
            <span className="status-text">
              Available for Freelance & Full-time Contracts
            </span>
          </div>

          <h1 className="hero-main-title">
            Hi, I'm <span className="brand-gradient">Safi Khan</span>
          </h1>

          <h2 className="hero-sub-headline">
            Engineering High-Performance <br />&{" "}
            <span className="highlight-text-effect">
              Interactive Web Experiences
            </span>
          </h2>

          <p className="hero-paragraph">
            Full-Stack Web Developer specializing in building scalable web
            applications with clean architecture and optimized performance.
            Proficient in modern frontend and backend technologies including
            React, Next.js, TypeScript, Tailwind CSS, and Node.js. Let's
            engineer something remarkable.
          </p>

          <div className="hero-action-buttons">
            <a href="#projects" className="action-btn-primary">
              <span>Explore My Work</span>
              <svg
                className="arrow-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>

            {/* 👇 Download Resume Button Added Here */}
            <a
              href="/Resume_Safi_Khan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn-secondary"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side: Creative Image Showcase */}
        <div className="hero-right-block">
          <div className="avatar-showcase-wrapper">
            <div className="ambient-rim-light"></div>
            <div className="portfolio-image-holder">
              <img
                src={myProfileImg}
                alt="Safi Khan Portfolio Profile"
                className="refined-profile-img"
              />
            </div>

            {/* Minimalist Floating Cards using Real Brand Vector Assets */}
            <div className="floating-ui-card tech-stack-card">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
                alt="React Architecture"
                className="spinning-react-logo"
                width="22"
                height="22"
              />
              <div className="card-meta">
                <span className="meta-title">Frontend Architecture</span>
                <span className="meta-sub">React / Next.js Expert</span>
              </div>
            </div>

            <div className="floating-ui-card performance-card">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
              <div className="card-meta">
                <span className="meta-title">Optimization</span>
                <span className="meta-sub">⚡ 100% Core Web Vitals</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
