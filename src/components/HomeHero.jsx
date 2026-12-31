import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { CursorDrivenParticleTypography } from './ui/cursor-driven-particles-typography'

export default function HomeHero({ setActiveTab, animate }) {
  return (
    <div className="intro-panel">
      <div className="intro-copy">
        <p className="hello">Hi, I’m</p>
        <h1>Anwar Raza<span>.</span></h1>
        <p className="specialty">Full Stack Developer</p>
        <p className="summary">I build web applications and developer tools with React, Node.js and MongoDB.</p>
        <div className="intro-actions">
          <button onClick={() => setActiveTab('projects')}>View Projects <ArrowDownRight /></button>
          <a href="/Anwar_res_updated.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight /></a>
        </div>
        <div className="social-row">
          <a href="https://github.com/Anwar12052006" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/anwar-raza-509abb260/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
      <div className="verbs" aria-hidden="true">
        {animate ? <CursorDrivenParticleTypography text={['Design','Code','Ship']} fontSize={52}
          lineGap={1.2} align="left" color="#FACC15" particleDensity={4} particleSize={1.5}
          className="w-full h-full"/> : 'Design. Code. Ship.'}
      </div>
    </div>
  )
}
