import { useEffect, useRef, useState } from "react";
import Hero from "./components/Hero.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { projects, services, skills } from "./data.js";

function Marquee() {
  const text = "PHP ✦ MySQL ✦ JavaScript ✦ React ✦ Next.js ✦ Bootstrap ✦ Python ✦ Clip Editing ✦ Database Design ✦ API/JSON ✦ ";
  return (
    <div className="marquee">
      <div className="marquee-track">
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta" }));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span>{time}</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    const els = mainRef.current.querySelectorAll(".window, .service, .about-box");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="checker"></div>

      <header>
        <a className="logo" href="#">chandra<span>.exe</span></a>
        <button id="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>MENU</button>
        <nav className={menuOpen ? "open" : ""} onClick={() => setMenuOpen(false)}>
          <a href="#work">work</a>
          <a href="#services">services</a>
          <a href="#about">about</a>
          <a href="#contact">contact</a>
        </nav>
      </header>

      <main ref={mainRef}>
        <Hero />
        <Marquee />

        <section id="work">
          <h2><span className="num">01</span> selected work</h2>
          <div className="grid">
            {projects.map((p) => (
              <ProjectCard key={p.file} project={p} />
            ))}
          </div>
        </section>

        <section id="services">
          <h2><span className="num">02</span> what i can do</h2>
          <div className="grid three">
            {services.map((s) => (
              <div className={"service " + s.bg} key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about">
          <h2><span className="num">03</span> about me</h2>
          <div className="about-box">
            <p>
              Student and freelance developer from Indonesia. Most of what I build
              comes from real problems around me — a top-up store that needed proper
              stock handling, a school inventory stuck in spreadsheets, scam messages
              hitting people I know. I like shipping things that actually get used,
              not just demos.
            </p>
            <p>
              Currently taking freelance work: websites, databases, and clip editing.
              Fast replies, honest estimates, revisions discussed openly.
            </p>
            <ul className="skills">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact">
          <h2><span className="num">04</span> let's talk</h2>
          <div className="contact-box">
            <p>
              Got a project, or a website/database that needs fixing?<br />
              Email me — I usually reply the same day.
            </p>
            <a className="btn pink big" href="mailto:chandra.frontwebdev@gmail.com">
              chandra.frontwebdev@gmail.com
            </a>
            <p className="clock">local time in indonesia: <Clock /> WIB</p>
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} muhammad chandra maulana · built with react + vite</p>
      </footer>

      <div className="checker"></div>
    </>
  );
}
