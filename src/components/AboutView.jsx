import React from 'react';
import PerspectiveGridBackground from './PerspectiveGridBackground';
import { AsciiGlitchRipple } from './ui/ascii-glitch-ripple';
import './AboutView.css';

export default function AboutView() {
  return (
    <div className="about-section-container">
      {/* Seamless atmospheric blend between Hero and About */}
      <div className="about-blend-atmosphere" aria-hidden="true" />

      {/* 3D Perspective Wireframe Grid Room Background */}
      <PerspectiveGridBackground />

      {/* Text displayed directly over the 3D grid - not on any card */}
      <div className="about-content-wrapper">
        <div className="about-content">
          <AsciiGlitchRipple as="h2" className="about-title">
            About
          </AsciiGlitchRipple>

          <ul className="about-bullet-list">
            <li className="about-bullet-item">
              <span className="about-bullet-dot">•</span>
              <span>
                I'm a{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  Full Stack Developer
                </AsciiGlitchRipple>{' '}
                pursuing a{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  Bachelor of Engineering in Information Technology
                </AsciiGlitchRipple>{' '}
                at University Institute of Engineering &amp; Technology, Panjab University (2023 – Present).
              </span>
            </li>

            <li className="about-bullet-item">
              <span className="about-bullet-dot">•</span>
              <span>
                Skilled in the{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  MERN stack (MongoDB, Express.js, React.js, Node.js)
                </AsciiGlitchRipple>
                , REST APIs, JWT authentication, and database design.
              </span>
            </li>

            <li className="about-bullet-item">
              <span className="about-bullet-dot">•</span>
              <span>
                Built production-grade web systems incorporating{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  Tailwind CSS, GeoJSON geospatial queries, and Role-Based Access Control (RBAC)
                </AsciiGlitchRipple>{' '}
                for scalable client-server applications.
              </span>
            </li>

            <li className="about-bullet-item">
              <span className="about-bullet-dot">•</span>
              <span>
                Solid foundation in core Computer Science fundamentals:{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  Data Structures &amp; Algorithms, OOP, DBMS, and Operating Systems
                </AsciiGlitchRipple>
                , programming in JavaScript and C++.
              </span>
            </li>

            <li className="about-bullet-item">
              <span className="about-bullet-dot">•</span>
              <span>
                Passionate problem solver with a LeetCode rating of{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  1840 (Top 6% globally)
                </AsciiGlitchRipple>{' '}
                and over{' '}
                <AsciiGlitchRipple as="strong" className="about-highlight">
                  330+ DSA problems solved
                </AsciiGlitchRipple>
                .
              </span>
            </li>
          </ul>

          {/* EXPERIENCE SECTION DIRECTLY BELOW */}
          <div id="experience" className="about-experience-section">
            <div className="experience-header-wrapper">
              <AsciiGlitchRipple as="h3" className="experience-heading">
                WORK EXPERIENCE
              </AsciiGlitchRipple>
              <div className="experience-divider" aria-hidden="true" />
            </div>

            <div className="experience-job-item mb-8">
              <div className="experience-job-header-top">
                <span>
                  <AsciiGlitchRipple as="span" className="font-bold">
                    Polytropic Services Pvt. Ltd.
                  </AsciiGlitchRipple>
                </span>
                <span>Patna, Bihar</span>
              </div>

              <div className="experience-job-header-sub">
                <span>Web Development Intern</span>
                <span>Jun 2025 – Jul 2025</span>
              </div>

              <ul className="experience-bullet-list">
                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Built responsive full-stack web applications using{' '}
                    <AsciiGlitchRipple as="strong" className="about-highlight">
                      React.js, Node.js, Express.js, and Tailwind CSS
                    </AsciiGlitchRipple>
                    .
                  </span>
                </li>

                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Developed and integrated{' '}
                    <AsciiGlitchRipple as="strong" className="about-highlight">
                      RESTful APIs
                    </AsciiGlitchRipple>
                    , optimizing CRUD operations for scalable client–server communication.
                  </span>
                </li>

                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Collaborated in a 10-member Agile team to implement 10+ production features and enhance application reliability.
                  </span>
                </li>
              </ul>
            </div>

            <div className="experience-job-item">
              <div className="experience-job-header-top">
                <span>
                  <AsciiGlitchRipple as="span" className="font-bold">
                    Infosys Springboard
                  </AsciiGlitchRipple>
                </span>
                <span>Remote</span>
              </div>

              <div className="experience-job-header-sub">
                <span>Full Stack Development Intern (Virtual Internship 6.0)</span>
                <span>Nov 2025 – Jan 2026</span>
              </div>

              <ul className="experience-bullet-list">
                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Developed a full-stack MERN application for civic issue management with secure REST APIs and responsive UI.
                  </span>
                </li>

                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Implemented{' '}
                    <AsciiGlitchRipple as="strong" className="about-highlight">
                      JWT authentication, Role-Based Access Control (RBAC)
                    </AsciiGlitchRipple>
                    , and authorization for Admin, Volunteer, and User roles.
                  </span>
                </li>

                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Built a{' '}
                    <AsciiGlitchRipple as="strong" className="about-highlight">
                      GeoJSON-based geospatial assignment system
                    </AsciiGlitchRipple>{' '}
                    to automatically assign complaints to the nearest volunteer.
                  </span>
                </li>

                <li className="experience-bullet-item">
                  <span className="experience-bullet-dot">•</span>
                  <span>
                    Engineered complaint lifecycle management with reassignment logic, activity logging, and an admin dashboard using Tailwind CSS.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* ACHIEVEMENTS SECTION */}
          <div id="achievements" className="about-experience-section">
            <div className="experience-header-wrapper">
              <AsciiGlitchRipple as="h3" className="experience-heading">
                ACHIEVEMENTS
              </AsciiGlitchRipple>
              <div className="experience-divider" aria-hidden="true" />
            </div>

            <ul className="experience-bullet-list">
              <li className="experience-bullet-item">
                <span className="experience-bullet-dot">•</span>
                <span>
                  Achieved a LeetCode Contest Rating of{' '}
                  <AsciiGlitchRipple as="strong" className="about-highlight">
                    1840 (Top 6% globally)
                  </AsciiGlitchRipple>{' '}
                  and solved{' '}
                  <AsciiGlitchRipple as="strong" className="about-highlight">
                    330+ DSA problems
                  </AsciiGlitchRipple>
                  .
                </span>
              </li>

              <li className="experience-bullet-item">
                <span className="experience-bullet-dot">•</span>
                <span>
                  Secured{' '}
                  <AsciiGlitchRipple as="strong" className="about-highlight">
                    3rd Rank in the GDG UIET Mock Coding Test
                  </AsciiGlitchRipple>{' '}
                  among competitive programming participants.
                </span>
              </li>

              <li className="experience-bullet-item">
                <span className="experience-bullet-dot">•</span>
                <span>
                  Ranked{' '}
                  <AsciiGlitchRipple as="strong" className="about-highlight">
                    799th out of 32,000+ participants
                  </AsciiGlitchRipple>{' '}
                  in LeetCode Weekly Contest 477.
                </span>
              </li>
            </ul>
          </div>

          {/* CERTIFICATIONS SECTION */}
          <div id="certifications" className="about-experience-section">
            <div className="experience-header-wrapper">
              <AsciiGlitchRipple as="h3" className="experience-heading">
                CERTIFICATIONS
              </AsciiGlitchRipple>
              <div className="experience-divider" aria-hidden="true" />
            </div>

            <ul className="experience-bullet-list">
              <li className="experience-bullet-item">
                <span className="experience-bullet-dot">•</span>
                <span>
                  <AsciiGlitchRipple as="strong" className="about-highlight">
                    Infosys Springboard
                  </AsciiGlitchRipple>{' '}
                  – JavaScript &amp; TypeScript
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Smooth Gradient Transition from Yellow into Black */}
      <div className="about-bottom-transition" aria-hidden="true" />
    </div>
  );
}
