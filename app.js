const PROJECTS = [
  {
    id: "contest-hub",
    name: "Contest Hub Worldwide",
    shortDescription:
      "A comprehensive platform for discovering and participating in contests worldwide. Users can browse contests, register, submit entries, and track their progress.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Firebase", "JWT", "TailwindCSS"],
    liveUrl: "https://contest-hub-auth-ac5a2.web.app/",
    repoUrl: "https://github.com/dev-peyas9911/contest-hub-client",
    challenges: [
      "Implementing secure user authentication and authorization with Firebase and JWT.",
      "Designing an efficient database schema to handle contest data, user registrations, and submissions.",
      "Creating a responsive UI that works seamlessly across different devices and screen sizes.",
      "Managing state for complex contest filtering, search functionality, and user dashboard.",
      "Optimizing API calls and data fetching to ensure fast load times and smooth user experience.",
    ],
    improvements: [
      "Add real-time notifications for contest updates and deadline reminders.",
      "Implement advanced filtering options (category, date range, prize amount).",
      "Add a rating and review system for contests and organizers.",
      "Introduce social features like sharing contests and following favorite organizers.",
      "Add analytics dashboard for contest organizers to track participation and engagement.",
    ],
    imageUrl: "https://i.ibb.co.com/gM9pF9Ly/contest-hub.png",
  },
  {
    id: "real-estate",
    name: "Real Estate for Business",
    shortDescription:
      "A full-stack real estate marketplace platform where users can browse property listings, search by filters, and authenticated users can add/edit properties through a dashboard.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "TailwindCSS", "REST API"],
    liveUrl: "https://unrivaled-sprite-bd6809.netlify.app/",
    repoUrl: "https://github.com/dev-peyas9911/real-estate-client",
    challenges: [
      "Building a robust property search and filter system (location, price, category, features).",
      "Implementing secure JWT-based authentication for user registration and login.",
      "Creating a user dashboard for managing property listings (CRUD operations).",
      "Designing a scalable MongoDB schema to handle property data, images, and user relationships.",
      "Optimizing image upload and storage for property photos.",
      "Ensuring responsive design works perfectly on mobile, tablet, and desktop devices.",
    ],
    improvements: [
      "Add advanced map integration to show property locations visually.",
      "Implement real-time chat functionality between buyers and sellers.",
      "Add email notifications for new property matches and inquiries.",
      "Introduce property comparison feature for users.",
      "Add virtual tour functionality for properties.",
      "Implement payment gateway integration for property bookings.",
    ],
    imageUrl: "https://i.ibb.co.com/Jwj9QwPF/real-estate.png",
  },
  {
    id: "pet-care",
    name: "Pet Care Services",
    shortDescription:
      "A comprehensive pet care service platform where pet owners can find and book services like grooming, veterinary care, pet sitting, and more.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "TailwindCSS", "REST API"],
    liveUrl: "https://inquisitive-lebkuchen-0237a1.netlify.app/",
    repoUrl: "https://github.com/dev-peyas9911/pet-care-project",
    challenges: [
      "Creating an intuitive booking system with date/time selection and service provider availability.",
      "Implementing user roles (pet owners, service providers, admins) with appropriate permissions.",
      "Building a review and rating system to help users choose the best service providers.",
      "Designing a flexible database schema to handle various pet types, services, and booking statuses.",
      "Implementing secure payment processing and booking confirmation workflows.",
      "Creating a responsive design that works well for mobile users who need quick access to services.",
    ],
    improvements: [
      "Add real-time chat between pet owners and service providers.",
      "Implement push notifications for booking confirmations and reminders.",
      "Add a pet profile management system with vaccination records and medical history.",
      "Introduce a loyalty program and rewards system for frequent users.",
      "Add integration with Google Maps for service provider locations.",
      "Implement video consultation feature for veterinary services.",
    ],
    imageUrl: "https://i.ibb.co.com/Dg6tKxHc/pet-care.png",
  },
];

function Navbar({ onNavigate, onSelectProject, isProjectDetail }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleNavClick = (section) => {
    setIsOpen(false);
    if (section === "projects" && isProjectDetail) {
      onSelectProject(null);
      setTimeout(() => onNavigate(section), 0);
    } else {
      onNavigate(section);
    }
  };

  return (
    <header className="site-header">
      <div className="container nav-container">
        <div className="logo" onClick={() => handleNavClick("home")} style={{ cursor: "pointer" }}>
          PB<span>.</span>
        </div>
        <button
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`nav ${isOpen ? "nav--open" : ""}`}>
          <button className="nav-link" onClick={() => handleNavClick("about")}>
            About
          </button>
          <button className="nav-link" onClick={() => handleNavClick("skills")}>
            Skills
          </button>
          <button className="nav-link" onClick={() => handleNavClick("projects")}>
            Projects
          </button>
          <button className="nav-link nav-cta" onClick={() => handleNavClick("contact")}>
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onViewProjects, onContact }) {
  return (
    <section className="hero" id="home" data-aos="fade-up" data-aos-duration="800">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">MERN Stack Developer</p>
          <h1>
            Building modern, full‑stack experiences
            <br />
            with the MERN ecosystem.
          </h1>
          <p className="hero-subtitle">
            I&apos;m <span className="highlight">Peyas Barmon</span>, a MERN stack developer who
            loves turning ideas into fast, reliable, and user‑friendly web applications.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={onViewProjects}>
              View Projects
            </button>
            <button className="btn-secondary" onClick={onContact}>
              Let&apos;s Connect
            </button>
          </div>
          <div className="hero-actions" style={{ marginTop: "0.9rem" }}>
            <a href="resume.pdf" className="btn-secondary" target="_blank" rel="noreferrer">
              View / Download Resume
            </a>
          </div>
        </div>

        <div className="hero-photo-wrapper">
          <div className="hero-photo-placeholder" data-aos="zoom-in" data-aos-delay="100">
            <img
              src="https://i.ibb.co.com/JjkqcpZ6/Chat-GPT-Image-Jan-5-2026-03-24-36-PM.png"
              alt="Portrait of MERN stack developer Peyas Barmon"
            />
          </div>
          <div className="hero-badge">
            <span className="badge-dot" />
            <div>
              <p className="badge-title">MERN Stack Developer</p>
              <p className="badge-subtitle">React • Node.js • MongoDB • Express</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section" id="about" data-aos="fade-up" data-aos-offset="160">
      <div className="container section-grid">
        <div>
          <h2>About Me</h2>
        </div>
        <div className="section-content">
          <p>
            I&apos;m <strong>Peyas Barmon</strong>, a MERN stack developer who enjoys building
            end‑to‑end web applications—from designing clean APIs to crafting responsive,
            accessible user interfaces. My journey with programming started with simple HTML
            pages and curiosity about how the web works, and has grown into a passion for building
            real products that solve real problems.
          </p>
          <p>
            Over time, I gravitated toward JavaScript and the MERN stack because it lets me stay in
            one language across the entire stack. I love working on projects where I can design the
            data model, write expressive backend logic, and then bring it all to life with
            component‑driven UIs in React.
          </p>
          <p>
            The type of work I enjoy most involves building dashboards, admin tools, and SaaS‑style
            applications where performance, clarity, and maintainability matter. I focus on writing
            clean, reusable code, documenting what I build, and keeping the developer experience
            smooth for anyone who works with my code in the future.
          </p>
          <p>
            Outside of programming, I enjoy following technology trends, exploring new tools in the
            JavaScript ecosystem, and staying active through sports. These interests help me stay
            curious, disciplined, and creative—qualities that I bring into every project I work on.
          </p>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section className="section" id="skills" data-aos="fade-up" data-aos-offset="160">
      <div className="container section-grid">
        <div>
          <h2>Skills</h2>
        </div>
        <div className="section-content">
          <p className="section-intro">
            A focused, modern tech stack for building full‑stack JavaScript applications.
          </p>
          <div className="skills-group">
            <h3>Frontend</h3>
            <div className="tag-grid">
              <span className="tag">React</span>
              <span className="tag">JavaScript (ES6+)</span>
              <span className="tag">TypeScript</span>
              <span className="tag">HTML5</span>
              <span className="tag">CSS3</span>
              <span className="tag">Responsive Design</span>
            </div>
          </div>
          <div className="skills-group">
            <h3>Backend</h3>
            <div className="tag-grid">
              <span className="tag">Node.js</span>
              <span className="tag">Express</span>
              <span className="tag">MongoDB</span>
              <span className="tag">REST APIs</span>
              <span className="tag">JWT Auth</span>
            </div>
          </div>
          <div className="skills-group">
            <h3>Tools & Workflow</h3>
            <div className="tag-grid">
              <span className="tag">Git & GitHub</span>
              <span className="tag">npm / Yarn</span>
              <span className="tag">VS Code</span>
              <span className="tag">Vercel / Render</span>
              <span className="tag">Postman</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="section" id="education" data-aos="fade-up" data-aos-offset="160">
      <div className="container section-grid">
        <div>
          <h2>Education</h2>
        </div>
        <div className="section-content">
          <p>
            <strong>Bachelor of Science in Mathematics</strong>
            <br />
            <span className="muted-text">
              Gurudayal Government College &middot; Kishoreganj, Dhaka, Bangladesh &middot; Final
              year (B.Sc.)
            </span>
          </p>
          <p>
            Coming from a non‑CSE background, studying Mathematics has trained me to think
            analytically, break down complex problems, and work with abstract concepts. This
            mindset translates directly into how I design data models, reason about algorithms, and
            structure my code as a MERN stack developer.
          </p>
          <p>
            Alongside my B.Sc. studies, I&apos;ve been learning web development independently,
            building full‑stack projects with React, Node.js, Express, and MongoDB. This combination
            of mathematical thinking and hands‑on coding experience helps me approach software
            engineering with both precision and creativity.
          </p>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="section" id="experience" data-aos="fade-up" data-aos-offset="160">
      <div className="container section-grid">
        <div>
          <h2>Experience</h2>
        </div>
        <div className="section-content">
          <p>
            <strong>Freelance MERN Stack Developer</strong>
            <br />
            <span className="muted-text">Remote &middot; Project‑based</span>
          </p>
          <p>
            I have worked on MERN‑based projects where I built REST APIs, authentication systems,
            and responsive dashboards. My responsibilities included planning features with clients,
            breaking work into milestones, implementing the stack end‑to‑end, and deploying to
            cloud platforms.
          </p>
          <p>
            Even when I&apos;m not on a formal contract, I treat personal projects with the same
            level of professionalism—writing clean code, using Git for version control, and
            documenting my work to make collaboration easy in the future.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ onSelectProject }) {
  return (
    <section className="section" id="projects" data-aos="fade-up" data-aos-offset="160">
      <div className="container section-grid">
        <div>
          <h2>Projects</h2>
        </div>
        <div className="section-content">
          <p className="section-intro">
            A selection of projects that showcase my experience working with the MERN stack and
            modern web technologies.
          </p>
          <div className="projects-grid">
            {PROJECTS.map((project) => (
              <article key={project.id} className="project-card" data-aos="fade-up" data-aos-delay="100">
                <div className="project-thumb">
                  <img src={project.imageUrl} alt={`${project.name} cover`} />
                </div>
                <div className="project-body">
                  <h3>{project.name}</h3>
                  <p>{project.shortDescription}</p>
                  <div className="project-tags">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <button
                      className="btn-secondary"
                      style={{ paddingInline: "1rem", fontSize: "0.85rem" }}
                      onClick={() => onSelectProject(project.id)}
                    >
                      View More / Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectDetail({ project, onBack }) {
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [project.id]);

  return (
    <section className="section project-detail" data-aos="fade-up" data-aos-duration="700">
      <div className="container">
        <button className="btn-secondary project-detail-back" onClick={onBack}>
          ← Back to projects
        </button>
        <div className="section-content project-detail-card">
          <div className="project-detail-header">
            <div>
              <h2>{project.name}</h2>
              <p className="section-intro">{project.shortDescription}</p>
            </div>
            <div className="project-detail-image">
              <img src={project.imageUrl} alt={`${project.name} cover`} />
            </div>
          </div>
          <div className="project-detail-grid">
            <div>
              <h3>Main Technology Stack</h3>
              <ul className="project-detail-list">
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Links</h3>
              <ul className="project-detail-list">
                <li>
                  <strong>Live Project:</strong>{" "}
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    {project.liveUrl}
                  </a>
                </li>
                <li>
                  <strong>GitHub Repository (Client):</strong>{" "}
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    {project.repoUrl}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="project-detail-columns">
            <div>
              <h3>Challenges Faced</h3>
              <ul className="project-detail-list">
                {project.challenges.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Improvements &amp; Future Plans</h3>
              <ul className="project-detail-list">
                {project.improvements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section" id="contact" data-aos="fade-up" data-aos-offset="160">
      <div className="container section-grid">
        <div>
          <h2>Contact</h2>
        </div>
        <div className="section-content">
          <p className="section-intro">
            Feel free to reach out for freelance work, collaborations, or just to say hello.
          </p>
          <div className="contact-info">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:dev.peyasbarmon0024@gmail.com">dev.peyasbarmon0024@gmail.com</a>
            </p>
            <p>
              <strong>Phone:</strong> <a href="tel:01625689911">01625689911</a>
            </p>
            <p>
              <strong>WhatsApp:</strong>{" "}
              <a href="https://wa.me/8801625689911" target="_blank" rel="noreferrer">
                01625689911
              </a>
            </p>
          </div>
          <div className="social-icons contact-social">
            <a
              href="https://github.com/dev-peyas9911"
              aria-label="GitHub"
              className="social-icon"
              target="_blank"
              rel="noreferrer"
            >
              <span>GH</span>
            </a>
            <a
              href="https://www.linkedin.com/in/peyas-barmon/"
              aria-label="LinkedIn"
              className="social-icon"
              target="_blank"
              rel="noreferrer"
            >
              <span>in</span>
            </a>
            <a href="#" aria-label="Twitter" className="social-icon">
              <span>X</span>
            </a>
            <a
              href="https://www.facebook.com/peyas.barmon/"
              aria-label="Facebook"
              className="social-icon"
              target="_blank"
              rel="noreferrer"
            >
              <span>f</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-bottom">
        <span>
          © {year} Peyas Barmon. Built with React &amp; the MERN stack in mind.
        </span>
      </div>
    </footer>
  );
}

function App() {
  const [selectedProjectId, setSelectedProjectId] = React.useState(null);
  const selectedProject = PROJECTS.find((p) => p.id === selectedProjectId) || null;

  React.useEffect(() => {
    if (window.AOS) {
      window.AOS.init({
        once: true,
        duration: 700,
        easing: "ease-out-cubic",
      });
    }
  }, []);

  React.useEffect(() => {
    if (window.AOS) {
      window.AOS.refreshHard();
    }
  }, [selectedProjectId]);

  const navigateToSection = (id) => {
    if (id === "home") {
      setSelectedProjectId(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleViewProjects = () => {
    setSelectedProjectId(null);
    navigateToSection("projects");
  };

  const handleContact = () => {
    setSelectedProjectId(null);
    navigateToSection("contact");
  };

  return (
    <>
      <Navbar
        onNavigate={navigateToSection}
        onSelectProject={setSelectedProjectId}
        isProjectDetail={!!selectedProject}
      />
      <main>
        {!selectedProject && (
          <>
            <Hero onViewProjects={handleViewProjects} onContact={handleContact} />
            <AboutSection />
            <SkillsSection />
            <EducationSection />
            <ExperienceSection />
            <ProjectsSection onSelectProject={setSelectedProjectId} />
            <ContactSection />
          </>
        )}
        {selectedProject && (
          <ProjectDetail project={selectedProject} onBack={() => setSelectedProjectId(null)} />
        )}
      </main>
      <Footer />
    </>
  );
}

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}

