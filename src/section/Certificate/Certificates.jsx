import { useState } from "react";
import "./Certificates.css";

import cert1 from "../../assets/fea_certificate.jpeg";
import cert2 from "../../assets/mtt_inter_completion_letter.jpeg";
import cert3 from "../../assets/safi_dm_cetificate.jpeg";
import cert4 from "../../assets/Sofia_dca_certificate.jpeg";

const Certificates = () => {
  const [activeCertificate, setActiveCertificate] = useState(null);

  const certificatesData = [
    {
      id: 1,
      title: "Certificate Of Personality Developement Course And Fluent English Spoken",
      issuer: "Freedom Employbility Academy",
      date: "Dec 2025",
      imageAsset: cert1,
      badgeIcon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      id: 2,
      title: " Web Developement and Desighning Internship Completing Certificate From MangoTreeTech",
      issuer: "MangoTreeTechnology",
      date: "Feb 2026",
      imageAsset: cert2,
      badgeIcon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      id: 3,
      title: "Completion Certificate in Digital Marketing Core. specialization in SEO and Web Desighning As well",
      issuer: "Sofia Smart Centre",
      date: "May 2025",
      imageAsset: cert3,
      badgeIcon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      id: 4,
      title: "Diploma in Computer application and python as well",
      issuer: "Sofia Cooperative Educational Society",
      date: "Jan 2026",
      imageAsset: cert4,
      badgeIcon:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
  ];

  return (
    <section className="cert-container" id="certifications">
      <div className="cert-bg-glow cert-light-left"></div>
      <div className="cert-bg-glow cert-light-right"></div>

      <div className="cert-content-wrapper">
        <div className="cert-section-header">
          <span className="cert-mini-tag">Achievements</span>
          <h2 className="cert-main-title">
            My <span className="cert-gradient-text">Certifications</span>
          </h2>
          <div className="cert-header-line"></div>
          <p className="cert-section-desc">
            Verified credentials aur professional milestones jo meri core
            engineering capabilities ko validate karte hain.
          </p>
        </div>

        <div className="cert-display-grid">
          {certificatesData.map((cert) => (
            <div
              key={cert.id}
              className="cert-premium-card"
              onClick={() => setActiveCertificate(cert)}
            >
              <div className="cert-image-window">
                <img
                  src={cert.imageAsset}
                  alt={cert.title}
                  className="cert-thumbnail"
                />
                <div className="cert-overlay-blur">
                  <span className="view-badge-text">
                    Click to Open Full Certificate
                  </span>
                </div>
              </div>

              <div className="cert-details-box">
                <div className="cert-meta-row">
                  <span className="cert-issuer-tag">{cert.issuer}</span>
                  <span className="cert-date-tag">{cert.date}</span>
                </div>
                <h3 className="cert-card-title">{cert.title}</h3>

                <div className="cert-card-footer">
                  <div className="cert-tech-badge">
                    <img
                      src={cert.badgeIcon}
                      alt="Tech Icon"
                      className="cert-badge-logo"
                    />
                  </div>
                  <div className="cert-action-arrow">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 17L17 7M17 7H7M17 7V17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeCertificate && (
        <div
          className="cert-lightbox-modal"
          onClick={() => setActiveCertificate(null)}
        >
          <div className="modal-backdrop-blur"></div>

          <div
            className="modal-content-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setActiveCertificate(null)}
            >
              &times;
            </button>

            <div className="modal-graphic-wrapper">
              <img
                src={activeCertificate.imageAsset}
                alt={activeCertificate.title}
                className="modal-full-img"
              />
            </div>

            <div className="modal-caption-banner">
              <div>
                <h4 className="modal-caption-title">
                  {activeCertificate.title}
                </h4>
                <p className="modal-caption-subtitle">
                  Issued officially by {activeCertificate.issuer} &bull;{" "}
                  {activeCertificate.date}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
