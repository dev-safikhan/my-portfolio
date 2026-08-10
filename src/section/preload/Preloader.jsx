import React, { useState, useEffect } from 'react';
import './Preloader.css'; // 👈 CRITICAL: CSS file yahan import honi chahiye!

const Preloader = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Reload hone par hamesha 2 seconds tak preloader dikhega
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000); // 2 Seconds Intro Animation Duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader-overlay ${isLoaded ? 'loaded' : ''}`}>
      <div className="preloader-content">
        <div className="preloader-brand">
          Safi<span className="brand-gradient">.dev</span>
        </div>
        <div className="preloader-bar-container">
          <div className="preloader-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;