export default function AboutView() {
  return (
    <div className="bio">
      <h2>About</h2>
      <p>I’m studying Information Technology at UIET, Panjab University, where I started my engineering degree in 2023. I work across the stack, from responsive React interfaces to REST APIs and geospatial queries in MongoDB.</p>
      <dl>
        <div><dt>LeetCode rating</dt><dd>1,840</dd></div>
        <div><dt>Global standing</dt><dd>Top 6%</dd></div>
        <div><dt>DSA problems solved</dt><dd>330+</dd></div>
      </dl>
      <h3>Experience</h3>
      <article>
        <time>Nov 2025 – Jan 2026</time>
        <div>
          <h4>Infosys Springboard</h4>
          <strong>Full Stack Development Intern · Remote</strong>
          <p>I built a civic issue tracker that assigns reports to the nearest volunteer using GeoJSON. I added role-based access, JWT authentication and an admin dashboard for tracking and reassigning reports.</p>
        </div>
      </article>
      <article>
        <time>Jun – Jul 2025</time>
        <div>
          <h4>Polytropic Services Pvt. Ltd.</h4>
          <strong>Web Development Intern · Patna, Bihar</strong>
          <p>I shipped 10+ features with a team of 10, building responsive interfaces in React and Tailwind CSS and integrating REST APIs with Node.js and Express.</p>
        </div>
      </article>
      <h3>Achievements &amp; certifications</h3>
      <p>I placed 799th among 32,000+ participants in LeetCode Weekly Contest 477 and third in the GDG UIET Mock Coding Test.</p>
      <p>JavaScript &amp; TypeScript certification · Infosys Springboard</p>
    </div>
  )
}
