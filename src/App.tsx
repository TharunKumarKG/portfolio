import { ReactNode, useEffect, useState } from "react";
import { ME } from "./data";
import { THEMES, Theme } from "./themes";
import { Award, Code2, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import Stack from "./Stack";
import Matrix from "./Matrix";
import Languages from "./languages";
import Welcome from "./Welcome";

const ICONS = { GitHub: Github, LinkedIn: Linkedin, LeetCode: Code2 };


const SOCIALS = [
  ["WhatsApp","https://wa.me/919363750322","fluency/48/whatsapp--v2"],
  ["LinkedIn", "https://www.linkedin.com/in/tharun-kumar-02bb57378", "fluency/48/linkedin"],
  ["Instagram", "https://www.instagram.com/tharunkumar08082008", "fluency/48/instagram-new"],
  ["GitHub", "https://github.com/TharunKumarKG", "fluency/48/github"],
  ["Email", "mailto:tharun8637@gmail.com", "fluency/48/gmail-new"],
  ["Location","https://www.google.com/maps/place/Gudiyattam,+Tamil+Nadu/@12.9296647,78.8109479,221392m/data=!3m1!1e3!4m6!3m5!1s0x3bad6c46a7ae8895:0xcdcbae4e2409ca70!8m2!3d12.9436983!4d78.869567!16s%2Fg%2F11pz1b1f9m?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D","color/48/google-maps-new"],
];

const TAL = "https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/external-";

const CODING = [
  ["LeetCode", "https://leetcode.com/u/Tharun_Kumar_G/", "level-up-your-coding-skills-and-quickly-land-a-job-logo"],
  ["Codeforces", "https://codefores.com/", "codeforces-programming-competitions-and-contests-programming-community-logo"],
  ["HackerRank", "https://hakerrank.com/", "hackerrank-is-a-technology-company-that-focuses-on-competitive-programming-logo"],
];

const PROJECT_IMAGES: Record<string, string> = {
  "Digital Footprint Analyser": "/projects/digital.png",
  "Suspicious Screen Record Detector": "/projects/susp.png",
  "Multimodule Biometric Verification": "/projects/biom.png",
  "Railway Track Crack Detection": "/projects/railbot.png",
  "Open-Source C Library": "/projects/c-lib.png",
  "Interactive Terminal Portfolio":"/projects/terminal.png",
  "College Equipment Rental and Skill Exchange Platform":"/projects/x-strang.png",
};

// tilts a card toward the mouse pointer
const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(700px) rotateX(${-y * 16}deg) rotateY(${x * 16}deg) scale(1.03)`;
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="reveal mx-auto max-w-5xl scroll-mt-20 px-5 py-20">
      <h2 className="mb-8 text-3xl font-black uppercase tracking-tight text-accent sm:text-5xl">{title}</h2>
      {children}
    </section>
  );
}

const saved = (): Theme => {
  const t = localStorage.getItem("theme");
  return t && Object.hasOwn(THEMES, t) ? (t as Theme) : "corporate";
};

export default function App() {
  const [theme, setTheme] = useState<Theme>(saved);
  const [rain, setRain] = useState(false);

  useEffect(() => {
    ["--bg", "--fg", "--dim", "--a", "--b"].forEach((name, i) =>
      document.documentElement.style.setProperty(name, THEMES[theme][i]));
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.isIntersecting && e.target.classList.add("show")), { threshold: 0.1 });
    document.querySelectorAll(".reveal, .slide").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

useEffect(() => {
  if (sessionStorage.getItem("visited")) return;
  sessionStorage.setItem("visited", "1");
  fetch("/api/visit", {
    method: "POST",
    body: JSON.stringify({ referrer: document.referrer }),
  }).catch(() => {});
}, []);

  const nav = ["about", "skills", "projects", "services","profiles","certifications", "journey","education", "contact"];

  return (
    <>
      <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-bg px-5 py-3">
        <a href="#home" className="text-xl font-black text-accent">TK</a>
        <nav className="flex flex-wrap gap-4 text-sm capitalize">
          {nav.map((n) => <a key={n} href={`#${n}`} className="hover:text-accent">{n}</a>)}
        </nav>
        <button onClick={() => setRain(true)} className="rounded-md border border-accent px-3 py-1 text-sm">
          Matrix
        </button>
        <select aria-label="Theme" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}
          className="rounded-md border border-accent bg-bg px-2 py-1 text-sm">
          {Object.keys(THEMES).map((t) => <option key={t}>{t}</option>)}
        </select>
      </header>

      <main>
        <div id="home" className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden">
          <h1 className="name pointer-events-none absolute inset-x-0 top-6 whitespace-nowrap text-center text-[9vw] font-black uppercase leading-none text-accent">
            {ME.name}
          </h1>
          <img src="/icons/portrait.webp" alt={`Portrait of ${ME.name}`} className="portrait relative mx-auto h-[68svh] w-full object-contain object-bottom" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg/80 px-5 pb-8 pt-20 text-center" style={{ background: "linear-gradient(to top, var(--bg) 45%, transparent)" }}>
            <p className="mb-4 text-lg font-bold sm:text-2xl">{ME.role}</p>
            <a href="#projects" className="mr-3 inline-block rounded-full bg-accent px-6 py-3 font-bold text-bg">See my work</a>
            <a href="#contact" className="inline-block rounded-full border border-accent px-6 py-3">Contact me</a>
          </div>
        </div>

        <Section id="about" title="About"><p className="max-w-2xl text-lg leading-relaxed">{ME.about}</p></Section>

        <Section id="skills" title="Skills">
          <Stack />
          <Languages />
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {ME.projects.map(([name, tech, detail], i) => (
              <article key={name} className={`card slide ${i % 2 ? "from-right" : "from-left"}`}>
                {PROJECT_IMAGES[name] && (
                  <img src={PROJECT_IMAGES[name]} alt={`${name} screenshot`} loading="lazy"
                    className="mb-4 aspect-video w-full rounded-xl object-cover" />
                )}  
                <h3 className="text-xl font-bold">{name}</h3>
                <p className="my-2 text-sm text-hi">{tech}</p>
                <p className="text-dim">{detail}</p>
              </article>
            ))}

          </div>
        </Section>

        <Section id="services" title="Services">
          <div className="grid gap-5 md:grid-cols-2">
            {ME.services.map((s) => (
            <div key={s.name} className="card">
              <h3 className="mb-2 text-xl font-bold text-hi">{s.name}</h3>
              <p className="text-dim">{s.detail}</p>
            </div>
            ))}
          </div>
        </Section>

        <Section id="profiles" title="coding profiles">
          <div className="flex flex-wrap justify-center gap-5">
            {CODING.filter(([, url]) => url).map(([name, url, icon]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" className="card flex items-center gap-3">
              <img src={`${TAL}${icon}-color-tal-revivo.png`} alt="" width={48} height={48} className="rounded-lg bg-white p-1" />
            </a>
             ))}
            <a key="credly" href="https://www.credly.com/users/tharun-kumar.80c92c5e/badges/credly" target="_blank" rel="noreferrer"  className="card flex items-center gap-3">
              <img src="/icons/credly.png" width={48} height={48} className="rounded-lg bg-white p-1"  alt="credly" />  
            </a>
            <a key="Codekrack" href="https://www.codekrack.in/dashboard" target="_blank" rel="noreferrer"  className="card flex items-center gap-3">
              <img src="/icons/Codekrack - Big.jpg" width={96} height={96} className="rounded-lg bg-white p-1"  alt="codekrack" />  
            </a>
            <a key="Skillrack" href="https://www.skillrack.com/faces/resume.xhtml?id=562579&key=0675d5258ac9f4b98b7d23269b208c838880ac44" target="_blank" rel="noreferrer"  className="card flex items-center gap-3">
              <img src="/icons/skillrack.png" width={192} height={192} className="rounded-lg bg-white p-1"  alt="skillrack" />  
            </a>
          </div>
        </Section>


        <Section id="certifications" title="Certifications">
          <div className="grid gap-8 md:grid-cols-2"> 
          {ME.certifications.map((c) => (
            <a key={c.image} href={c.image} target="_blank" rel="noreferrer"
              className="card block w-fit max-w-full !p-3 transition hover:-translate-y-1">
              <img src={c.image} alt={`${c.title} certificate`}
                className="h-auto max-h-96 w-auto max-w-full rounded-lg" />
              <div className="w-0 min-w-full pt-3">
                <h3 className="font-bold">{c.title}</h3>
                <p className="text-sm text-dim">{c.issuer}</p>
              </div>
            </a>
            ))}
          </div>
        </Section>


        <Section id="journey" title="Journey">
          <ol className="border-l-2 border-accent pl-6">
            {ME.journey.map(([when, title, detail]) => (
              <li key={title} className="mb-8">
                <p className="text-sm text-hi">{when}</p>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-dim">{detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <div className="card">
          <img src="/icons/college.png" alt="Jeppiaar Institute of Technology campus"
            className="mb-4 h-56 w-full rounded-xl object-cover sm:h-72" loading="lazy" />
          <p className="text-sm text-hi">Expected May 2029</p>
          <h3 className="mt-1 text-xl font-bold">B.Tech in Information Technology</h3>
          <p className="text-dim">Jeppiaar Institute of Technology, Chennai</p>
          <p className="mt-3 inline-block rounded-full border border-accent px-3 py-1 text-sm">CGPA: 9.645</p>
          </div>
        </Section>


        <Section id="contact" title="Let’s connect">
          <p className="mb-6 text-lg">Open to software development and cybersecurity internships.</p>
          <div className="mt-6 flex justify-center gap-4">
            {SOCIALS.map(([name, url, icon]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" title={name}
                className="rounded-xl bg-white p-2 transition hover:-translate-y-1">
                <img src={`https://img.icons8.com/${icon}.png`} alt={name} width={40} height={40} />
              </a>
            ))}
          </div>
        </Section>

      </main>
      <footer className="py-8 text-center text-sm text-dim">
        {rain && <Matrix onClose={() => setRain(false)} />}
        © {new Date().getFullYear()} {ME.name}
      <p className="text-center text-xs text-dim">
        <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline">Icons by Icons8</a>
      </p>
      </footer>
      <Welcome />
    </>
  );
}
