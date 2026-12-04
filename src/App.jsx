
import {
  FaArrowDown,
  FaBriefcase,
  FaCode,
  FaDatabase,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaInstagram,
  FaLocationDot,
  FaPaperPlane,
  FaRobot,
  FaStar,
} from "react-icons/fa6";
import { IconContext } from "react-icons";
import { SiNodedotjs, SiReact } from "react-icons/si";
import "./App.css";

const skills = [
  {
    title: "Programming Languages",
    icon: <FaCode />,
    tags: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    icon: <SiReact />,
    tags: ["HTML", "CSS", "React.js"],
  },
  {
    title: "Backend Development",
    icon: <SiNodedotjs />,
    tags: ["Node.js", "Express.js", "Django"],
  },
  {
    title: "Databases",
    icon: <FaDatabase />,
    tags: ["MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "Generative AI",
    icon: <FaRobot />,
    tags: ["Generative AI", "Google Gemini API"],
  },
];

const projects = [
  {
    name: "Local Farmers – E-Commerce Platform",
    description:
      "A web-based platform that enables farmers to sell products directly to customers.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    kind: "farm",
    image: "/images/farmers.png",
    icon: <FaBriefcase />,
    repositoryUrl: "https://github.com/survinikitha23-dotcom/Local-Farmers-E-commerce-Platform",
  },
  {
    name: "Job Portal Lite",
    description:
      "A React job portal with a Node.js and Express API for job listings, authentication, and applications.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    kind: "jobs",
    image: "/images/jobportal.png",
    icon: <FaBriefcase />,
    repositoryUrl: "https://github.com/survinikitha23-dotcom/job-portal-lite",
  },
  {
    name: "AI Resume Success Predictor",
    description:
      "An AI-powered application that analyzes a resume vs job description and provides improvement suggestions.",
    tags: ["Python", "Streamlit", "Gemini API", "Scikit-learn"],
    kind: "resume",
    image: "/images/airesume.png",
    icon: <FaChartIcon />,
    repositoryUrl: "https://github.com/survinikitha23-dotcom/AI-Resume-Success-Predictor",
  },
];

function FaChartIcon() {
  return <FaStar />;
}

function handleContactSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const nameInput = form.elements.namedItem("name");
  const emailInput = form.elements.namedItem("email");
  const messageInput = form.elements.namedItem("message");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  nameInput.setCustomValidity(name ? "" : "Please enter your name.");
  emailInput.setCustomValidity(email ? "" : "Please enter your email address.");
  messageInput.setCustomValidity(message ? "" : "Please enter a message.");

  if (!form.reportValidity()) {
    return;
  }

  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:survinikitha23@gmail.com?subject=${subject}&body=${body}`;
}

function App() {
  const portfolio = (
    <div className="portfolio">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Survi Nikitha home">
          <span className="brand-mark">SN</span>
          <span>Survi Nikitha</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="resume-button"
          href="/resume.pdf"
          download="Survi_Nikitha_Resume.pdf"
          aria-label="Download Resume"
        >
          <FaArrowDown /> Resume
        </a>
      </header>

      <main>
        <section className="hero" id="home" aria-label="Introduction">
          <div className="hero-content">
            <p className="hello"><span aria-hidden="true">👋</span> Hello, I’m</p>
            <h1>Survi <span>Nikitha</span></h1>
            <h2>Aspiring Software Developer</h2>
            <p className="hero-description">
              MCA graduate passionate about building web applications,
              exploring modern technologies and Generative AI, and solving
              real-world problems with technology.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                <FaPaperPlane /> View My Projects
              </a>
              <a className="button button-outline" href="#contact">
                <FaEnvelope /> Contact Me
              </a>
            </div>
            <div className="hero-facts">
              <span><FaGraduationCap /> MCA Graduate (2024 – 2026)</span>
              <span><FaStar /> CGPA: 8.5</span>
              <span><FaLocationDot /> Hyderabad, India</span>
            </div>
          </div>
          <div className="hero-image" role="img" aria-label="Developer illustration surrounded by technology icons" />
          <div className="hero-floor" />
        </section>

        <section className="about-section section-rule" id="about">
          <div className="about-copy">
            <div className="section-heading align-left">
              <p>GET TO KNOW ME</p>
              <h2>About <span>Me</span></h2>
            </div>
            <div className="about-summary">
              <img className="about-art" src="/images/about.webp" alt="Developer working at a laptop in a purple-lit workspace" loading="lazy" decoding="async" />
              <div>
                <h3>A little about my journey</h3>
                <p>
                  I am Survi Nikitha, an MCA graduate from Aurora’s PG College,
                  Uppal. I am passionate about software development and building
                  practical web applications.
                </p>
                <p>
                  Through my academic projects, I have explored frontend
                  development, backend technologies, databases and Generative
                  AI. I enjoy learning new technologies and improving my
                  development skills.
                </p>
              </div>
            </div>
          </div>
          <article className="education-card">
            <div className="education-title">
              <FaGraduationCap />
              <h3>My Education</h3>
              <FaGraduationCap className="cap-outline" />
            </div>
            <div className="education-details">
              <span className="timeline-dot" />
              <div>
                <strong>2024 – 2026</strong>
                <h4>Master of Computer Applications (MCA)</h4>
                <p>Aurora’s PG College, Uppal</p>
                <span className="cgpa">CGPA: 8.5</span>
              </div>
            </div>
          </article>
        </section>

        <section className="skills-section section-rule" id="skills">
          <div className="section-heading centered">
            <p>MY TECHNICAL EXPERTISE</p>
            <h2>Technical <span>Skills</span></h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <div className="skill-title">
                  <span className="skill-icon">{skill.icon}</span>
                  <h3>{skill.title}</h3>
                </div>
                <div className="skill-tags">
                  {skill.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section section-rule" id="projects">
          <div className="section-heading centered">
            <p>WHAT I’VE BUILT</p>
            <h2>My <span>Projects</span></h2>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-preview">
                  <img className="project-preview-image" src={project.image} alt={`${project.name} homepage screenshot`} loading="lazy" decoding="async" />
                  <span className="project-badge" aria-hidden="true">{project.icon}</span>
                </div>
                <div className="project-body">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-actions" aria-label={`${project.name} links`}>
                    <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                      <FaGithub /> GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-rule" id="contact">
          <div className="contact-intro">
            <div className="section-heading align-left">
              <p>LET’S CONNECT</p>
              <h2>Get in <span>Touch</span></h2>
            </div>
            <p>I am open to fresher opportunities and exciting learning experiences. Let’s connect!</p>
          </div>
          <div className="contact-details">
            <a href="mailto:survinikitha23@gmail.com"><span><FaEnvelope /></span><span><b>Email</b>survinikitha23@gmail.com</span></a>
            <div><span><FaLocationDot /></span><span><b>Location</b>Hyderabad, India</span></div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <label><span className="visually-hidden">Your Name</span><input name="name" placeholder="Your Name" required onInput={(event) => event.currentTarget.setCustomValidity("")} /></label>
              <label><span className="visually-hidden">Your Email</span><input name="email" type="email" placeholder="Your Email" required onInput={(event) => event.currentTarget.setCustomValidity("")} /></label>
            </div>
            <label><span className="visually-hidden">Your Message</span><textarea name="message" placeholder="Your Message" rows="3" required onInput={(event) => event.currentTarget.setCustomValidity("")} /></label>
            <button type="submit"><FaPaperPlane /> Send Message</button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">SN</span><span>Survi Nikitha</span></a>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <div className="social-links" aria-label="Social profiles">
          <a
            href="https://github.com/survinikitha23-dotcom"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub />
          </a>
          <button type="button" disabled aria-label="Instagram profile not provided"><FaInstagram /></button>
        </div>
      </footer>
    </div>
  );

  return (
    <IconContext.Provider value={{ attr: { "aria-hidden": true, focusable: "false" } }}>
      {portfolio}
    </IconContext.Provider>
  );
}

export default App;
