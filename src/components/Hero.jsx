import { useEffect, useState } from "react";

const lines = [
  "fullstack web developer",
  "php + mysql enjoyer",
  "react / next.js builder",
  "database fixer",
  "clip editor, hook in 3 seconds"
];

function useTyping() {
  const [text, setText] = useState("");

  useEffect(() => {
    let line = 0;
    let char = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = lines[line];
      if (!deleting) {
        char++;
        setText(word.slice(0, char));
        if (char === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 55);
      } else {
        char--;
        setText(word.slice(0, char));
        if (char === 0) {
          deleting = false;
          line = (line + 1) % lines.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 28);
      }
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return text;
}

export default function Hero() {
  const typed = useTyping();

  return (
    <section className="hero">
      <div className="sticker s1">open for work!</div>
      <div className="sticker s2">est. indonesia</div>
      <p className="hi">hi, i'm <b>muhammad chandra maulana</b> 👋</p>
      <h1>
        i build websites<br />
        &amp; edit clips<br />
        <span className="hl">that people</span><br />
        actually watch.
      </h1>
      <p className="typed-line">&gt; {typed}<span className="cursor">_</span></p>
      <div className="hero-btns">
        <a className="btn pink" href="#work">see my work ↓</a>
        <a className="btn white" href="https://github.com/chandrafrontwebdev" target="_blank" rel="noreferrer">github ↗</a>
      </div>
    </section>
  );
}
