
import { useState } from "react";
import profile from "./assets/profile.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Menu,
  X,
  Download,
  Globe,
  Database,
  Wrench,
  MessageCircle
} from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaPhp,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaBootstrap
} from "react-icons/fa";

import {
  SiExpress,
  SiMysql,
  SiMongodb
} from "react-icons/si";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Services", "#services"],
    ["Contact", "#contact"],
  ];

  const projects = [
    {
      number: "01",
      category: "WEB DESIGN",
      title: "Ciella by Z.D",
      description:
        "An elegant landing page concept for a Tunisian custom cake and pastry business.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      image: "/projects/ciella-preview.png",
      demo: "https://ciella-cake-atelier.lovable.app",
      type: "Design Concept",
    },
    {
  number: "02",
  category: "AI & DATA SCIENCE",
  title: "AirSense",
  description:
    "An air-quality analysis and prediction project focused on analyzing Tunisian air-quality data and forecasting future pollution levels using machine learning.",
  technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
  image: "/projects/airsense-preview.png",
  demo: null,
  github: "https://github.com/mouelhi-omar/AirSense",
  type: "Academic Project",
},
  ];

  return (
    <div className="app">
      <header className="navbar">
<a href="#home" className="logo">
  <img
    src={profile}
    alt="Omar's profile"
    className="navbar-avatar"
    onClick={(e) => {
      e.preventDefault();
      setIsPhotoOpen(true);
    }}
  />
  OMAR<span>Mouelhi</span>
</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map(([name, link]) => (
            <a
              key={name}
              href={link}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}
          <a href="#contact" className="nav-contact">
            Hire Me <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>
      {isPhotoOpen && (
  <div
    className="photo-modal"
    onClick={() => setIsPhotoOpen(false)}
  >
    <button
      className="photo-close"
      onClick={() => setIsPhotoOpen(false)}
      aria-label="Close enlarged photo"
    >
      <X size={28} />
    </button>

    <img
      src={profile}
      alt="Omar - Full profile photo"
      className="enlarged-photo"
      onClick={(e) => e.stopPropagation()}
    />
  </div>
)}

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Available for freelance projects
            </div>

            <p className="intro">HELLO, I'M OMAR MOUELHI</p>

            <h1>
              Full-Stack
              <br />
              <span>Web Developer</span>
            </h1>

            <p className="hero-description">
             I build modern, responsive and user-friendly web applications for businesses and individuals. I specialize in React, Node.js and PHP. Let's turn your ideas into reality.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me <Mail size={18} />
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
               <FaGithub size={24} />
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={24} />
              </a>
              <a href="mailto:your-email@example.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="code-card">
              <div className="code-header">
                <span></span><span></span><span></span>
                <p>developer.js</p>
              </div>
              <div className="code-content">
                <p><span className="purple">const</span> developer = {"{"}</p>
                <p className="indent">
                  name: <span className="green">"Omar"</span>,
                </p>
                <p className="indent">
                  role: <span className="green">"Full-Stack Developer"</span>,
                </p>
                <p className="indent">
                  frontend: <span className="green">"React"</span>,
                </p>
                <p className="indent">
                  backend: <span className="green">"Node.js"</span>,
                </p>
                <p className="indent">
                  passion: <span className="green">"Building ideas"</span>
                </p>
                <p>{"}"}</p>
                <br />
                <p><span className="purple">console</span>.log(
                  <span className="green">"Let's work together!"</span>
                  );
                </p>
                <span className="cursor">|</span>
              </div>
            </div>
            <div className="floating-icon"><Code2 size={30} /></div>
          </div>
        </section>

<section className="about section" id="about">
  <p className="section-label">GET TO KNOW ME</p>
  <h2>About <span>Me</span></h2>

  <div className="about-content">
    <div className="about-text">
      <h3>Turning ideas into digital solutions.</h3>

      <p>
        I'm Omar Mouelhi, a web developer based in Tunisia
        and a technology enthusiast passionate about building
        modern and user-friendly web applications.
      </p>

      <p>
        I specialize in front-end and back-end development,
        using technologies like React, Node.js, PHP and databases
        to create practical digital solutions.
      </p>

      <p>
        I'm continuously improving my skills, exploring new
        technologies and looking forward to collaborating on
        projects that make a difference.
      </p>
    </div>

    <div className="about-stats">
      <div className="stat-card">
        <h3>Full-Stack</h3>
        <p>Development</p>
      </div>

      <div className="stat-card">
        <h3>React</h3>
        <p>Front-End</p>
      </div>

      <div className="stat-card">
        <h3>Node.js</h3>
        <p>Back-End</p>
      </div>
    </div>
  </div>
</section>


     
<section className="skills section" id="skills">
  <p className="section-label">MY TECHNOLOGIES</p>
  <h2>Technical <span>Skills</span></h2>

  <div className="skill-list">
    {[
      { name: "React", icon: <FaReact /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express", icon: <SiExpress /> },
      { name: "PHP", icon: <FaPhp /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "Bootstrap", icon: <FaBootstrap /> },
    ].map((skill) => (
      <div className="skill-item" key={skill.name}>
        <div className="skill-icon">{skill.icon}</div>
        <span>{skill.name}</span>
      </div>
    ))}
  </div>
</section>

<section className="projects section" id="projects">
  <p className="section-label">MY WORK</p>
  <h2>Featured <span>Projects</span></h2>
  <p className="section-description">
    Explore my projects, experiments and practical development work.
  </p>

  <div className="project-grid">
    {projects.map((project) => (
      <article className="project-card" key={project.number}>
        <div className="project-preview">
          {project.image ? (
            <img src={project.image} alt={project.title} />
          ) : (
            <div className="project-placeholder">
              <Code2 size={45} />
              <span>{project.title}</span>
            </div>
          )}
          <span className="project-type">{project.type}</span>
        </div>

        <div className="project-top">
          <span className="project-number">
            {project.number} / {project.category}
          </span>
          <ArrowUpRight />
        </div>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

      {project.demo && (
  <a
    href={project.demo}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    Visit Live Project <ArrowUpRight size={17} />
  </a>
)}

{project.github && (
  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    <FaGithub size={18} />
    View on GitHub <ArrowUpRight size={17} />
  </a>
)}
      </article>
    ))}
  </div>
</section>




<section className="services section" id="services">
  <p className="section-label">WHAT I OFFER</p>
  <h2>My <span>Services</span></h2>
  <p className="section-description">
    Practical web development solutions to help businesses
    build and improve their online presence.
  </p>

  <div className="service-grid">

    <article className="service-card">
      <Globe className="service-icon" />
      <h3>Website Development</h3>
      <p>
        Modern, responsive and user-friendly websites
        designed for businesses and startups.
      </p>
      <span className="service-number">01</span>
    </article>

    <article className="service-card">
      <Code2 className="service-icon" />
      <h3>Full-Stack Applications</h3>
      <p>
        Web applications combining frontend,
        backend and database integration.
      </p>
      <span className="service-number">02</span>
    </article>

    <article className="service-card">
      <Database className="service-icon" />
      <h3>Database Development</h3>
      <p>
        Database design, integration and management
        using MySQL and MongoDB.
      </p>
      <span className="service-number">03</span>
    </article>

    <article className="service-card">
      <Wrench className="service-icon" />
      <h3>Website Maintenance</h3>
      <p>
        Bug fixing, performance improvements
        and ongoing website updates.
      </p>
      <span className="service-number">04</span>
    </article>

  </div>
</section>



<section className="contact section" id="contact">
  <p className="section-label">LET'S CONNECT</p>

  <h2>
    Have a project in <span>mind?</span>
  </h2>

  <p className="contact-description">
    Have an idea or need a website for your business?
    Let's discuss your project and bring it to life.
  </p>

  <div className="contact-options">

    <a
      href="mailto:omar.mouelhi@iteam-univ.tn"
      className="contact-option"
    >
      <Mail size={24} />
      <div>
        <h3>Email Me</h3>
        <p>Let's discuss your project</p>
      </div>
      <ArrowUpRight size={20} />
    </a>

    <a
      href="https://wa.me/21629653434"
      target="_blank"
      rel="noreferrer"
      className="contact-option"
    >
      <MessageCircle size={24} />
      <div>
        <h3>WhatsApp</h3>
        <p>Let's chat directly</p>
      </div>
      <ArrowUpRight size={20} />
    </a>

  </div>

  <p className="contact-footer">
    I'm looking forward to hearing from you!
  </p>
</section>

      </main>


<footer className="footer">
  <div className="footer-content">

    <div className="footer-brand">
      <h3>Omar<span>.</span></h3>
      <p>Full-Stack Web Developer</p>
      <p>Building digital experiences with passion.</p>
    </div>

    <div className="footer-links">
      <h4>Quick Links</h4>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-social">
      <h4>Follow Me</h4>
      <a href="https://github.com/YOUR_USERNAME"
         target="_blank" rel="noreferrer">
        GitHub ↗
      </a>
      <a href="https://www.linkedin.com/in/YOUR_USERNAME/"
         target="_blank" rel="noreferrer">
        LinkedIn ↗
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Omar Mouelhi. All rights reserved.</p>
    <a href="#home">Back to top ↑</a>
  </div>
</footer>

    </div>
  );
}

export default App;
