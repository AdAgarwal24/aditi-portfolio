import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import profileImg from "./assets/Aditi_img.jpeg";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Moon, Sun,
  Sparkles, Code2, Palette, ExternalLink, GraduationCap, Download,
  Laptop, FileText, Braces, Layers, Cloud, MousePointer2
} from "lucide-react";
import "./style.css";
import nexnewsShot from "./assets/nexnews.png";
import todoShot from "./assets/todo.png";
import pdfShot from "./assets/pdf-merger.png";
import resumePdf from "./assets/Aditi-Agarwal-Resume.pdf";

const projects = [
  { no: "01", name: "PDF Merger", category: "WEB APPLICATION", description: "A browser-based utility to upload and merge multiple PDF files into one document, with a clean upload workflow and backend processing.", tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express"], url: "https://pdfx-merge-pdfs.onrender.com", image: pdfShot, alt: "PDFX PDF Merger application screenshot" },
  { no: "02", name: "NexNews", category: "REACT · API INTEGRATION", description: "A news platform that brings dynamic headlines into one interface with category navigation, article cards, and API-driven content.", tech: ["React", "JavaScript", "REST API"], url: "https://nexnewsnewsapp.vercel.app", image: nexnewsShot, alt: "NexNews headlines page screenshot" },
  { no: "03", name: "To-Do App", category: "FRONTEND DEVELOPMENT", description: "An interactive task manager with task creation, status filters, and a bold neon interface built with DOM manipulation.", tech: ["HTML", "CSS", "JavaScript", "DOM"], url: "https://adagarwal24.github.io/todo-app/", image: todoShot, alt: "To-Do List application screenshot" }
];

const skillGroups = [
  { label: "Frontend", icon: Code2, skills: ["HTML5", "CSS3", "JavaScript", "React"] },
  { label: "Programming & DSA", icon: Braces, skills: ["Java", "Arrays", "Strings", "Problem Solving"] },
  { label: "Tools & Cloud", icon: Cloud, skills: ["VS Code", "GitHub", "Microsoft Azure", "Azure AI"] }
];
const certifications = [
  ["Azure AI Cloud Developer Associate", "AI-200 · COMPLETED"],
  ["Security, Compliance & Identity Fundamentals", "SC-900"],
  ["Azure Data Fundamentals", "DP-900"],
  ["Azure AI Fundamentals", "AI-900"],
  ["Power Platform Fundamentals", "PL-900"]
];

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("aditi-theme") === "dark");
  const [loading, setLoading] = useState(true);
  const [activeSkill, setActiveSkill] = useState("React");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("aditi-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const nodes = document.querySelectorAll(
      ".hero-text, .hero-visual, .section-heading, .about-layout, .work-title-row, .project-card, .skills-layout, .group-project-inner, .education-card, .cert-layout > div, .cert-item, .contact-section > *"
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(n => n.classList.add("is-visible"));
      return;
    }
    nodes.forEach(n => n.classList.add("reveal-on-scroll"));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach(n => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  // Thin scroll progress line and a soft cursor glow on pointer devices.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    document.body.appendChild(progress);

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const amount = max > 0 ? window.scrollY / max : 0;
      progress.style.transform = `scaleX(${amount})`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    let glow;
    let moveGlow;
    if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      glow = document.createElement("div");
      glow.className = "cursor-glow";
      document.body.appendChild(glow);
      moveGlow = event => {
        glow.style.setProperty("--cursor-x", `${event.clientX}px`);
        glow.style.setProperty("--cursor-y", `${event.clientY}px`);
        glow.classList.add("is-active");
      };
      window.addEventListener("pointermove", moveGlow, { passive: true });
    }
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (moveGlow) window.removeEventListener("pointermove", moveGlow);
      progress.remove();
      if (glow) glow.remove();
    };
  }, []);

  return <div className="site-shell">
    {loading && <div className="site-loader" aria-label="Loading portfolio"><div className="loader-monogram">AA<span>.</span></div><div className="loader-line"><i /></div><small>CRAFTING DIGITAL EXPERIENCES</small></div>}
    <header className="topbar container">
      <a className="wordmark" href="#home" aria-label="Aditi home">aditi<span>.</span></a>
      <nav className="nav-links"><a href="#about">About</a><a href="#work">Work</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
      <div className="nav-right"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle light and dark mode">{dark ? <Sun size={17}/> : <Moon size={17}/>}<span>{dark ? "Light" : "Dark"}</span></button><a className="nav-contact" href="mailto:aditiiagarwal024@gmail.com">Let's talk <ArrowUpRight size={15}/></a></div>
    </header>
    <main>
      <section className="hero container" id="home">
        <div className="hero-text">
          <div className="availability"><span className="pulse"/> OPEN TO INTERNSHIP OPPORTUNITIES</div>
          <p className="hero-kicker">Hello, I'm <span>✳</span></p>
          <h1 className="name-headline"><span>ADITI</span><br/><em>AGARWAL.</em></h1>
          <p className="hero-role">Software Developer <span>·</span> Frontend Development <span>·</span> React <span>·</span> Java</p>
          <p className="hero-description">I enjoy turning ideas into interactive web experiences through technology, creativity, and problem-solving.</p>
          <div className="hero-buttons"><a className="btn btn-primary" href="#work">View my projects <ArrowUpRight size={17}/></a><a className="btn btn-resume" href={resumePdf} download="Aditi-Agarwal-Frontend-Resume.pdf"><Download size={16}/> Download resume</a></div>
          <div className="hero-socials"><a href="https://github.com/AdAgarwal24" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/aditi-agarwal-4214062a5/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href="mailto:aditiiagarwal024@gmail.com"><Mail size={17}/> Email</a></div>
        </div>
        <div className="hero-visual profile-scene" aria-label="Aditi Agarwal profile card">
          <div className="profile-orbit orbit-one"/><div className="profile-orbit orbit-two"/>
          <div className="profile-photo-frame">
            <div className="profile-photo-shine"/>
            <img src={profileImg} alt="Aditi Agarwal" className="profile-photo"/>
            <span className="profile-photo-label">ADITI / 2027</span>
          </div>
          <div className="profile-float profile-float-top"><Code2 size={15}/> React · Java</div>
          <div className="profile-float profile-float-bottom"><Sparkles size={15}/> Design-minded developer</div>
          <div className="profile-caption">Curiosity in the details.<br/>Purpose in every pixel.</div>
        </div>
        <div className="hero-index"><span>01</span> SCROLL TO EXPLORE <span className="index-line"/></div>
      </section>
      <section className="intro-band"><div className="container intro-band-inner"><span>DESIGN MINDED</span><i>✳</i><span>CODE DRIVEN</span><i>✳</i><span>ALWAYS LEARNING</span><i>✳</i><span>BUILT WITH CURIOSITY</span></div></section>
      <section className="section container" id="about">
        <div className="section-heading"><span className="eyebrow">01 / THE PERSON BEHIND THE PIXELS</span><span className="heading-mark">✳</span></div>
        <div className="about-layout"><h2>Part logic.<br/><span>Part imagination.</span></h2><div className="about-copy"><p className="lead">I'm Aditi, a B.Tech Computer Science and Engineering student at Parul University.</p><p>I enjoy building responsive web experiences with React and JavaScript, and bringing creative ideas to life through code.</p><p>I'm strengthening my problem-solving skills through Data Structures and Algorithms in Java while continuously learning and exploring new technologies.</p><div className="stats"><div><strong>8.39</strong><small>CGPA / 10</small></div><div><strong>2027</strong><small>GRADUATING</small></div><div><strong>03</strong><small>LIVE PROJECTS</small></div></div></div></div>
      </section>
      <section className="work-section" id="work"><div className="container section"><div className="section-heading"><span className="eyebrow">02 / SELECTED PROJECTS</span><span className="heading-mark">↘</span></div><div className="work-title-row"><h2>Little ideas.<br/><span>Real things.</span></h2><p>A few projects I've worked on while learning, building, and exploring the web.</p></div><div className="project-grid">{projects.map(p => <article className="project-card" key={p.no}><div className="project-card-top"><span>{p.no} / {p.category}</span><a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}><ExternalLink size={17}/></a></div><a className="project-image-link" href={p.url} target="_blank" rel="noreferrer" aria-label={`View ${p.name} live`}><img className="project-screenshot" src={p.image} alt={p.alt}/><span className="screenshot-overlay">Visit live project <ArrowUpRight size={17}/></span></a><div className="project-info"><h3>{p.name}</h3><p>{p.description}</p><div className="tech-list">{p.tech.map(t => <span key={t}>{t}</span>)}</div></div><div className="project-card-bottom"><a href={p.url} target="_blank" rel="noreferrer">View live project <ArrowUpRight size={16}/></a></div></article>)}</div></div></section>
      <section className="section container" id="skills"><div className="section-heading"><span className="eyebrow">03 / MY TOOLKIT</span><span className="heading-mark">✳</span></div><div className="skills-layout"><div><h2>Tools of<br/><span>my trade.</span></h2><p className="skills-intro">A growing toolkit for building useful, thoughtful web experiences.</p><div className="active-skill"><MousePointer2 size={16}/><span>Explore a node</span><b>{activeSkill}</b></div></div><div className="constellation">{skillGroups.map((group, gi) => <div className={`constellation-group group-${gi+1}`} key={group.label}><div className="constellation-heading"><group.icon size={17}/><span>{group.label}</span></div><div className="constellation-nodes">{group.skills.map((skill, si) => <button key={`${group.label}-${skill}-${si}`} className={`skill-node ${activeSkill===skill ? "selected" : ""}`} onMouseEnter={() => setActiveSkill(skill)} onFocus={() => setActiveSkill(skill)} onClick={() => setActiveSkill(skill)}>{skill}</button>)}</div></div>)}<div className="constellation-center"><span>AA</span><small>TOOLKIT</small></div></div></div></section>
      <section className="group-project-section"><div className="container group-project-inner"><div><span className="eyebrow">A COLLABORATIVE BUILD · GROUP PROJECT</span><h3>CareerLens <span>↗</span></h3><p>An AI-powered career guidance platform for resume analysis, ATS scoring, skill-gap insights, and personalized career roadmaps. My contribution focused on frontend development, building responsive user interfaces as part of the team.</p><div className="career-tech-list"><span>Next.js</span><span>React</span><span>TypeScript</span><span>Tailwind CSS</span><span>FastAPI</span><span>PostgreSQL</span></div><div className="career-project-links"><a className="btn btn-primary" href="https://career-lens-pearl.vercel.app/" target="_blank" rel="noreferrer">Live Demo <ExternalLink size={16}/></a><a className="btn btn-resume" href="https://github.com/MohammadZaid330/CareerLens" target="_blank" rel="noreferrer"><Github size={16}/> GitHub Repository <ArrowUpRight size={15}/></a></div><small>MY ROLE · FRONTEND DEVELOPMENT</small></div><div className="group-project-mark"><Layers size={42}/><span>CAREER<br/>LENS</span></div></div></section>
      <section className="education-section"><div className="container education-inner"><div><span className="eyebrow">04 / EDUCATION</span><h2>Learning with<br/><span>intent.</span></h2></div><div className="education-card"><div className="education-card-top"><GraduationCap size={22}/><span>2023 — 2027</span></div><h3>Parul University</h3><p>Bachelor of Technology · Computer Science & Engineering</p><div className="education-meta"><b>CGPA 8.39 / 10.0</b><span>Vadodara, Gujarat</span></div></div></div></section>
      <section className="cert-section"><div className="container section cert-layout"><div><div className="eyebrow">05 / CERTIFICATIONS</div><h2>Learning never<br/><span>goes out of style.</span></h2><p>Certifications listed in my resume.</p></div><div className="cert-list">{certifications.map(([name, code]) => <div className="cert-item" key={code}><GraduationCap size={18}/><b>{name}</b><span>{code}</span></div>)}</div></div></section>
      <section className="contact-section container" id="contact"><div className="contact-orbit">✳</div><span className="eyebrow">06 / YOUR TURN</span><h2>Have something<br/><em>good in mind?</em></h2><p>I'm open to internship opportunities and excited to contribute, learn, and grow with a team.</p><a className="btn btn-primary" href="mailto:aditiiagarwal024@gmail.com">Let's connect <ArrowUpRight size={17}/></a><div className="contact-bottom"><a href="mailto:aditiiagarwal024@gmail.com">aditiiagarwal024@gmail.com</a><div><a href="https://github.com/AdAgarwal24" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/aditi-agarwal-4214062a5/" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div></section>
    </main>
    <footer className="footer container"><span>© 2026 Aditi Agarwal</span><span>Designed & built with curiosity <b>✳</b></span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App />);
