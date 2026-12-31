import React, { useState, useEffect } from 'react';
import { EditorialContactLanyard } from './ui/editorial-contact-lanyard';

import './ContactView.css';

export default function ContactView({ motion }) {
  const [ropeLength, setRopeLength] = useState(180);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w <= 768) {
        setRopeLength(115);
      } else {
        setRopeLength(180);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="reach">
      <div className="reach-copy">
        <p>Hoshiarpur, Punjab · Open to engineering roles</p>
        <h2>Let’s work together</h2>
        <a href="mailto:anwarraza6299@gmail.com">anwarraza6299@gmail.com ↗</a>
      </div>
      {motion && <div className="badge-stage">
      <EditorialContactLanyard
        nameFirst="Anwar"
        nameLast="Raza"
        role="Full Stack Developer"
        email="anwarraza6299@gmail.com"
        githubUrl="https://github.com/Anwar12052006"
        linkedinUrl="https://www.linkedin.com/in/anwar-raza-509abb260/"
        resumeUrl="/Anwar_res_updated.pdf"
        location="Hoshiarpur, Punjab"
        anchorX="50%"
        anchorY={-5}
        ropeLength={ropeLength}
        stagePosition="absolute"
      />

      </div>}
      <div className="signature" aria-hidden="true">Anwar Raza</div>
    </div>
  )
}
