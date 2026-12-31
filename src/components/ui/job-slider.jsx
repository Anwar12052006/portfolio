import { useState, useRef } from "react"
import "./project-showcase.css"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "CleanStreet",
    tag: "Civic issue tracking",
    intro: "Residents report street issues on a map. CleanStreet finds the nearest volunteer and gives administrators downloadable reports.",
    stack: "MERN · MongoDB 2dsphere · JWT",
    demoUrl: "https://civic-issue-report-tracking-web-app.vercel.app/",
    githubUrl: "https://github.com/Anwar12052006/civic-issue-report-tracking-web-app",
    image: "/images/cleanstreet-preview.png"
  },
  {
    title: "DevForge",
    tag: "Backend generator CLI",
    intro: "Generate a Node.js backend with authentication, REST APIs and Docker configuration in under 30 seconds.",
    stack: "Node.js · REST · Docker",
    demoUrl: "https://dev-froge.vercel.app/",
    githubUrl: "https://github.com/Anwar12052006/Dev-Froge",
    image: "/images/devforge-preview.png"
  },
  {
    title: "React Dog",
    tag: "Interactive 3D studio",
    intro: "Scroll to move a 3D dog through a virtual studio, with custom shaders that change its materials in real time.",
    stack: "React · Three.js · GSAP",
    demoUrl: "https://react-dog-animated-websites.vercel.app/",
    githubUrl: "https://github.com/Anwar12052006/react-dog-animated-websites",
    image: "/images/react-dog-preview.png"
  },
  {
    title: "K72 Agency",
    tag: "Creative agency website",
    intro: "A video-led agency portfolio with scroll-driven galleries, animated menus and multi-column page transitions.",
    stack: "React · GSAP · Tailwind CSS",
    demoUrl: "https://k72-eight-alpha.vercel.app/",
    githubUrl: "https://github.com/Anwar12052006/K72",
    image: "/images/k72-preview.png"
  },
]

export default function JobSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const touchStartXRef = useRef(null)

  const handlePrev = () =>
    setCurrentSlide((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
  const handleNext = () =>
    setCurrentSlide((prev) => (prev === projects.length - 1 ? 0 : prev + 1))

  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      touchStartXRef.current = e.touches[0].clientX
    }
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartXRef.current - touchEndX
    if (diff > 45) {
      handleNext()
    } else if (diff < -45) {
      handlePrev()
    }
    touchStartXRef.current = null
  }

  const preview = useRef(null)
  const project = projects[currentSlide]
  const number = i => String(i + 1).padStart(2, "0")

  return (
    <div className="showcase" role="region" aria-label="Projects" aria-roledescription="carousel">
      <header>
        <h2>Projects</h2>
        <span>{number(currentSlide)} / {number(projects.length - 1)}</span>
        <button onClick={handlePrev} aria-label="Previous project"><ArrowLeft /></button>
        <button onClick={handleNext} aria-label="Next project"><ArrowRight /></button>
      </header>
      <article onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} aria-live="polite">
        <button className="enlarge" aria-label="Enlarge project preview" onClick={() => preview.current.showModal()}>
          <img key={project.image} src={project.image} alt={project.title + " website preview"} draggable={false} />
        </button>
        <div>
          <small>{project.tag}</small>
          <h3>{project.title}</h3>
          <p>{project.intro}</p>
          <strong>{project.stack.split(' · ').map(tool => <span key={tool}>{tool}</span>)}</strong>
          <footer>
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight /></a>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.74.54 1.49v2.18c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg> GitHub</a>
          </footer>
        </div>
      </article>
      <nav aria-label="Choose a project">
        {projects.map(({title}, i) => (
          <button key={title} aria-current={i === currentSlide} onClick={() => setCurrentSlide(i)}>
            <span>{number(i)}</span>{title}
          </button>
        ))}
      </nav>
      <dialog ref={preview} aria-label={project.title} onClick={() => preview.current.close()}>
        <img src={project.image} alt={project.title + " full preview"} />
        <button aria-label="Close preview">×</button>
      </dialog>
    </div>
  )
}
