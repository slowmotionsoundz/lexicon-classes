const skillGroups = [
  {
    title: "Web Development",
    description: "Building fast, modern web applications that look great and work smoothly on phones, tablets, and computers.",
    skills: ["React 19", "TypeScript", "Next.js", "JavaScript", "Vite", "HTML5 / CSS3", "Tailwind CSS"],
    example: "Yoma Bilar AB, Farozoner AB, SkåneVan, EcoDrive, and ClubLink Athlete Transit."
  },
  {
    title: "Backend, Cloud & Databases",
    description: "Building full-stack APIs, real-time features, relational databases, and cloud-hosted business systems.",
    skills: ["C# .NET", "ASP.NET Core", "Python", "SQLite & Database Design", "SignalR", "Microsoft Azure (Training)", "Firebase", "Vercel Functions", "Stripe & Swish"],
    example: "SkåneVan self-service Stripe & QR checkout, HIK Today on Fly.io, ClubLink Swish/Stripe billing, and Comedy Klipps automation."
  },
  {
    title: "Tools & Team Experience",
    description: "Industry-standard coding and deployment tools backed by 20+ years of running a company and managing teams.",
    skills: ["Git & GitHub", "GitHub Actions / Pages", "Fly.io", "Vercel", "ESLint", "Team Management", "Operations"],
    example: "Automated CI/CD deployments, 20+ years running international studio locations, and meeting strict deadlines."
  }
];

function SkillsSection() {
  return (
    <section className="skills-container" aria-label="Skills Overview">
      <div className="skills-header">
        <h3>Skills &amp; What I Build</h3>
        <p className="skills-subtitle">
          The programming languages, tools, and practical experience I bring to each project.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-card">
            <h4 className="skill-title">{group.title}</h4>
            <p className="skill-desc">{group.description}</p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>

            <div className="skill-example">
              <span className="example-label">In practice:</span>
              <p className="example-text">{group.example}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
