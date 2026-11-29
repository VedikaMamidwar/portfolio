import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, ExternalLink,
  Code2, Database, Layers3, Server, GraduationCap, BriefcaseBusiness,
  MapPin, Download, Sparkles, Globe2, ShoppingBag, Utensils, Rocket,
  PanelsTopLeft, CheckCircle2
} from "lucide-react";
import { projects, skills, experience, education, miniProjects } from "./data/portfolio.js";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const EMAIL = "vedikamamidwar5@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Portfolio Enquiry")}`;
const RESUME_PATH = "/resume.pdf";

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function ResumeLink({ className = "button button-secondary", children = "Download resume" }) {
  return (
    <a className={className} href={RESUME_PATH} download="Vedika-Mamidwar-Resume.pdf">
      {children} <Download size={16} />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <nav className="nav-shell container">
        <a className="brand" href="#home" aria-label="Vedika home">VM<span>.</span></a>
        <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <ResumeLink className="nav-resume" />
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
        <motion.div variants={fadeUp} className="availability"><span className="availability-dot" /> Open to full-time opportunities</motion.div>
        <motion.p variants={fadeUp} className="hero-kicker">HELLO, I'M VEDIKA MAMIDWAR</motion.p>
        <motion.h1 variants={fadeUp}>I build digital products<br /><span>with purpose.</span></motion.h1>
        <motion.p variants={fadeUp} className="hero-copy">
          Full Stack Developer focused on building thoughtful, responsive web applications. I enjoy turning ideas into practical digital experiences through clean interfaces, reliable backend systems and continuous learning.
        </motion.p>
        <motion.div variants={fadeUp} className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <ResumeLink />
          <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
        </motion.div>
        <motion.div variants={fadeUp} className="hero-meta">
          <span><MapPin size={15} /> India</span>
          <span className="meta-separator" />
          <span>React · Node.js · MongoDB</span>
        </motion.div>
      </motion.div>
      <motion.aside className="hero-card" initial={{ opacity: 0, scale: 0.96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.65 }}>
        <div className="hero-card-top"><span>DEVELOPER SNAPSHOT</span><Sparkles size={17} /></div>
        <div className="snapshot-mark">V<span>.</span></div>
        <h3>Curious by nature.<br />Builder by choice.</h3>
        <p>I enjoy transforming real-world needs into clear, useful and engaging web experiences.</p>
        <div className="snapshot-divider" />
        <div className="snapshot-stats">
          <div><strong>Full Stack</strong><span>Development focus</span></div>
          <div><strong>2027</strong><span>Graduation year</span></div>
        </div>
        <div className="floating-chip"><Code2 size={15} /> MERN Stack Developer</div>
      </motion.aside>
      <div className="hero-orbit" aria-hidden="true"><span className="orbit orbit-a"/><span className="orbit orbit-b"/><span className="orbit-core"><Code2 size={22}/></span><i className="orbit-dot dot-a"/><i className="orbit-dot dot-b"/><i className="orbit-dot dot-c"/></div>
      <a className="scroll-cue" href="#skills"><ArrowDown size={15} /> Scroll to explore</a>
    </section>
  );
}

function Skills() {
  const icons = [Code2, Layers3, Server, Database];
  return (
    <section className="section container" id="skills">
      <SectionHeading eyebrow="MY TOOLKIT" title="Skills & technologies" description="Technologies and tools I use to design, develop and improve full stack applications." />
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = icons[index];
          return <motion.article className="skill-card" key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="skill-icon"><Icon size={21} /></div>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
          </motion.article>;
        })}
      </div>
    </section>
  );
}

const projectIcons = [Layers3, Rocket, Globe2, PanelsTopLeft, ShoppingBag, Utensils];
function ProjectVisual({ index, project }) {
  const Icon = projectIcons[index % projectIcons.length];
  return (
    <div className={`project-visual visual-${index + 1}`}>
      <div className="visual-orb orb-one" /><div className="visual-orb orb-two" />
      <div className="visual-icon"><Icon size={30} strokeWidth={1.5} /></div>
      <div className="visual-caption"><span>FEATURED WORK / 0{index + 1}</span><strong>{project.visualTitle}</strong></div>
      <span className="project-number">0{index + 1}</span>
    </div>
  );
}

function Projects() {
  return (
    <section className="section section-soft" id="projects">
      <div className="container">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects & experiments" description="A collection of applications and hands-on experiments that reflect my interest in solving problems through technology." />
        <div className="projects-grid">
          {projects.map((project, index) => <motion.article className="project-card" key={project.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <ProjectVisual index={index} project={project} />
            <div className="project-body">
              <div className="project-topline"><span>{project.type}</span><span>{project.status}</span></div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              {project.items?.length > 0 && <div className="mini-projects"><span className="mini-label">IN THIS COLLECTION</span><div>{project.items.map(item => <span key={item}><CheckCircle2 size={12} /> {item}</span>)}</div></div>}
              <div className="project-links">
                {project.github ? <a href={project.github} target="_blank" rel="noreferrer">View on GitHub <Github size={15} /></a> : <span className="project-private">Project details available on request</span>}
                {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live project <ExternalLink size={15} /></a>}
              </div>
            </div>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionHeading eyebrow="MY JOURNEY" title="Experience & education" description="The practical experience and academic foundation behind my development journey." />
      <div className="journey-grid">
        <div className="journey-column">
          <h3 className="column-title"><BriefcaseBusiness size={18} /> Experience</h3>
          {experience.map(item => <article className="timeline-item" key={item.role}>
            <span className="timeline-dot" /><div className="timeline-meta">{item.period}</div><h4>{item.role}</h4><p className="timeline-org">{item.organization}</p><p>{item.description}</p>
          </article>)}
        </div>
        <div className="journey-column">
          <h3 className="column-title"><GraduationCap size={19} /> Education</h3>
          {education.map(item => <article className="timeline-item" key={item.degree}>
            <span className="timeline-dot" /><div className="timeline-meta">{item.period}</div><h4>{item.degree}</h4><p className="timeline-org">{item.institute}</p><p>{item.details}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-inner">
        <SectionHeading eyebrow="LET'S CONNECT" title={<>Let's build something<br /><span className="text-accent">meaningful.</span></>} description="I'm interested in full stack developer opportunities, collaborative projects and conversations about building useful digital products." />
        <div className="contact-actions">
          <a className="button button-primary" href={GMAIL_COMPOSE} target="_blank" rel="noreferrer">Email me <ArrowUpRight size={17} /></a>
          <a className="social-link" href="https://github.com/VedikaMamidwar" target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
          <a className="social-link" href="https://www.linkedin.com/in/vedika-mamidwar-549884293/" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
        </div>
        <a className="contact-email" href={GMAIL_COMPOSE} target="_blank" rel="noreferrer"><Mail size={16} /> {EMAIL}</a>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home">VM<span>.</span></a><p>Designed & built with care by Vedika Mamidwar.</p><a href="#home">Back to top ↑</a></div></footer>;
}

export default function App() {
  return <><Navbar /><main><Hero /><Skills /><Projects /><Experience /><Contact /></main><Footer /></>;
}
