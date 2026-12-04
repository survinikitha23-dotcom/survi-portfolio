
import { useEffect, useRef, useState } from "react";
import {
  FaArrowDown,
  FaBriefcase,
  FaChevronLeft,
  FaChevronRight,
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
  FaXmark,
} from "react-icons/fa6";
import { IconContext } from "react-icons";
import { createPortal } from "react-dom";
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
    overview:
      "A PHP and MySQL produce marketplace connecting customers, local farmers, delivery staff, and administrators through an order workflow.",
    objectives: [
      "Help customers browse produce, build carts, and place orders.",
      "Give farmers tools to manage products and orders.",
      "Coordinate delivery assignments and order-status updates.",
    ],
    features: [
      "Customer, farmer, delivery, and admin roles.",
      "Product browsing, cart management, checkout, and payment options.",
      "Order history, status tracking, wishlist, and customer feedback.",
      "Farmer product management and delivery assignment and confirmation.",
    ],
    workflow: [
      "Customers browse products and add items to a cart.",
      "At checkout, the order and selected payment method are recorded.",
      "Farmers process orders while administrators coordinate delivery assignments and order-status requests.",
      "Delivery staff mark orders delivered; customers can confirm delivery and leave feedback.",
    ],
    screenshots: [
      { src: "/images/farmers.png", caption: "Farmers Market landing page." },
      {
        src: "/images/project-screenshots/farmers-customer-login.png",
        caption: "Customer sign-in with customer and farmer role options.",
      },
      {
        src: "/images/project-screenshots/farmers-farmer-login.png",
        caption: "Farmer sign-in and product-management entry point.",
      },
    ],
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
    overview:
      "A role-based job portal with a React frontend and a Node.js/Express API backed by MongoDB.",
    objectives: [
      "Help students discover relevant listings and apply for jobs.",
      "Let recruiters create accounts and publish opportunities.",
      "Support job discovery with practical search and filtering controls.",
    ],
    features: [
      "Search listings by title or company and filter by location, job type, or skill.",
      "Student and recruiter registration and sign-in.",
      "Recruiters can post listings; students can apply to jobs.",
      "Listing views reflect application status for signed-in students.",
    ],
    workflow: [
      "A visitor registers or signs in as a student or recruiter.",
      "Students search and filter listings, then apply to a suitable job.",
      "Recruiters create job listings with role, company, location, type, skills, and salary details.",
      "The API stores jobs and applications in MongoDB.",
    ],
    screenshots: [
      {
        src: "/images/jobportal.png",
        caption: "Job search and filters; the captured sample has no listings.",
      },
      {
        src: "/images/project-screenshots/job-portal-login.png",
        caption: "Job Portal Lite sign-in form.",
      },
      {
        src: "/images/project-screenshots/job-portal-register.png",
        caption: "Account registration with student and recruiter roles.",
      },
    ],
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
    overview:
      "A Streamlit app that compares resume content with a target job description and provides keyword, ATS, and improvement feedback. Its similarity score is not a hiring-success probability.",
    objectives: [
      "Compare resume content with the requirements in a job description.",
      "Show relevant and missing skills or keywords and basic ATS checks.",
      "Offer actionable resume suggestions without presenting a score as a job-success prediction.",
    ],
    features: [
      "Upload a text-based PDF resume and extract its text.",
      "Calculate TF-IDF text similarity and skill-keyword matches.",
      "Report matched and missing terms with basic ATS compatibility checks.",
      "Provide local suggestions, with optional Gemini-generated feedback when configured.",
    ],
    workflow: [
      "Upload a PDF resume and paste the target job description.",
      "The app extracts resume text and runs local keyword and ATS checks.",
      "Review text similarity, matched and missing skills, and improvement suggestions.",
      "Gemini feedback can supplement local suggestions when an API key is configured.",
    ],
    screenshots: [
      {
        src: "/images/airesume.png",
        caption: "AI Resume Success Predictor sign-in and account options.",
      },
    ],
    detailsTags: [
      "Python",
      "Streamlit",
      "PyMuPDF",
      "Scikit-learn",
      "Google GenAI SDK",
      "python-dotenv",
    ],
  },
];

function FaChartIcon() {
  return <FaStar />;
}

function ProjectModal({ project, initialView, onClose }) {
  const [view, setView] = useState(initialView);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);
  const screenshots = project.screenshots;
  const currentScreenshot = screenshots[screenshotIndex];

  useEffect(() => {
    returnFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      } else if (view === "gallery" && screenshots.length > 1) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setScreenshotIndex((index) => (index + 1) % screenshots.length);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          setScreenshotIndex(
            (index) => (index - 1 + screenshots.length) % screenshots.length,
          );
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, screenshots.length, view]);

  function changeScreenshot(direction) {
    setScreenshotIndex(
      (index) => (index + direction + screenshots.length) % screenshots.length,
    );
  }

  return (
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`project-modal ${view === "gallery" ? "project-gallery-modal" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex="-1"
      >
        <header className="project-modal-header">
          <div>
            <p>{view === "gallery" ? "PROJECT SCREENSHOTS" : "PROJECT DETAILS"}</p>
            <h2 id="project-modal-title">{project.name}</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="project-modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close project dialog"
          >
            <FaXmark />
          </button>
        </header>

        {view === "details" ? (
          <div className="project-modal-content">
            <section className="project-detail-intro" aria-label="Project overview">
              <h3>Overview</h3>
              <p>{project.overview}</p>
            </section>

            <div className="project-detail-grid">
              <section className="project-detail-block">
                <h3>Objectives</h3>
                <ul>
                  {project.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </section>
              <section className="project-detail-block">
                <h3>Key Features</h3>
                <ul>
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>
              <section className="project-detail-block">
                <h3>Project Workflow</h3>
                <ol>
                  {project.workflow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
              <section className="project-detail-block">
                <h3>Technologies Used</h3>
                <div className="project-detail-tags">
                  {(project.detailsTags || project.tags).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </section>
            </div>

            <section className="project-detail-screenshots">
              <div className="project-detail-section-heading">
                <h3>Project Screenshots</h3>
                <button
                  type="button"
                  className="project-text-button"
                  onClick={() => setView("gallery")}
                >
                  View Gallery
                </button>
              </div>
              <div className="project-screenshot-grid">
                {screenshots.map((screenshot, index) => (
                  <button
                    className="project-screenshot-thumb"
                    key={screenshot.src}
                    type="button"
                    onClick={() => {
                      setScreenshotIndex(index);
                      setView("gallery");
                    }}
                    aria-label={`Open screenshot: ${screenshot.caption}`}
                  >
                    <img src={screenshot.src} alt="" loading="lazy" />
                    <span>{screenshot.caption}</span>
                  </button>
                ))}
              </div>
            </section>

            <a
              className="project-modal-repository"
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub /> View GitHub Repository
            </a>
          </div>
        ) : (
          <div className="project-gallery-content">
            <div className="project-gallery-stage">
              <img
                key={currentScreenshot.src}
                src={currentScreenshot.src}
                alt={`${project.name}: ${currentScreenshot.caption}`}
              />
            </div>
            <p className="project-gallery-caption">{currentScreenshot.caption}</p>
            <div className="project-gallery-controls">
              <button
                type="button"
                onClick={() => changeScreenshot(-1)}
                disabled={screenshots.length < 2}
                aria-label="Previous screenshot"
              >
                <FaChevronLeft /> Previous
              </button>
              <span aria-live="polite">
                {screenshotIndex + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                onClick={() => changeScreenshot(1)}
                disabled={screenshots.length < 2}
                aria-label="Next screenshot"
              >
                Next <FaChevronRight />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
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
  const [selectedProject, setSelectedProject] = useState(null);
  const [initialModalView, setInitialModalView] = useState("details");

  function openProject(project, view) {
    setInitialModalView(view);
    setSelectedProject(project);
  }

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
                  <button
                    className="project-preview-trigger"
                    type="button"
                    onClick={() => openProject(project, "gallery")}
                    aria-label={`View screenshots for ${project.name}`}
                  >
                    <img className="project-preview-image" src={project.image} alt={`${project.name} screenshot`} loading="lazy" decoding="async" />
                  </button>
                  <span className="project-badge" aria-hidden="true">{project.icon}</span>
                </div>
                <div className="project-body">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-actions" role="group" aria-label={`${project.name} links`}>
                    <button type="button" onClick={() => openProject(project, "details")}>
                      View Details
                    </button>
                    <button type="button" onClick={() => openProject(project, "gallery")}>
                      View Screenshots
                    </button>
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
      {selectedProject &&
        createPortal(
          <ProjectModal
            project={selectedProject}
            initialView={initialModalView}
            onClose={() => setSelectedProject(null)}
          />,
          document.body,
        )}
    </IconContext.Provider>
  );
}

export default App;
