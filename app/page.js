import Nav from "./components/Nav";
import Gallery from "./components/Gallery";
import Effects from "./components/Effects";
import FlameButton from "./components/FlameButton";
import { socialIcons } from "./components/Icons";
import { R, ext, Lines, CaseCard, Contact } from "./components/Blocks";
import {
  profile,
  socials,
  hero,
  ticker,
  experienceSection,
  experience,
  casesSection,
  projects,
  skillsSection,
  skills,
  tools,
} from "./data";

function Hero() {
  return (
    <section className="hero">
      <div className="blur"></div>
      <div className="ct">
        <div className="idc" {...R}>
          <img src={profile.avatar} alt={profile.name} width="120" height="120" />
          <div className="who">
            <b>{profile.name}</b>
            <small>{profile.role}</small>
          </div>
          {socials.map((s) => {
            const Icon = socialIcons[s.name];
            return (
              <a key={s.name} className="sq" href={s.href} {...ext} aria-label={s.name}>
                {Icon && <Icon />}
              </a>
            );
          })}
        </div>
        <h1 className="h" {...R}>
          <Lines lines={hero.headline} />
        </h1>
        <FlameButton href={hero.cta.href} label={hero.cta.label} reveal />
      </div>
    </section>
  );
}

function Info() {
  return (
    <div className="info rule">
      <h3 {...R}>
        {profile.location}
        <span>{profile.reach}</span>
      </h3>
      <p {...R}>{profile.intro}</p>
    </div>
  );
}

function Ticker() {
  return (
    <div className="tick" aria-hidden="true">
      <ul id="tick">
        {[...ticker, ...ticker].map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
    </div>
  );
}

function SplitLeft({ title, text, cta }) {
  return (
    <div className="left">
      <div className="blur" style={{ left: -20, top: -20 }}></div>
      <h2 className="h" {...R}>
        <Lines lines={Array.isArray(title) ? title : [title]} />
      </h2>
      <div className="tx" {...R}>
        <p className="sub">{text}</p>
        {cta && <FlameButton href={cta.href} label={cta.label} external={cta.external} />}
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section className="sec rule" id="experience">
      <div className="split">
        <SplitLeft {...experienceSection} />
        <ul className="xp" id="xp" {...R}>
          {experience.map((x) => (
            <li key={x.company + x.period}>
              <div className="top">
                <b>{x.company}</b>
                <span>{x.period}</span>
              </div>
              <h3>{x.role}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section className="sec rule" id="work">
      <div className="head2">
        <h2 className="h" {...R}>
          {casesSection.title}
        </h2>
        <FlameButton href={casesSection.cta.href} label={casesSection.cta.label} reveal />
      </div>
      <div className="cases" id="cases" {...R}>
        {projects
          .filter((p) => p.featured)
          .map((p) => (
            <CaseCard key={p.id} p={p} />
          ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="sec rule" id="skills">
      <div className="split">
        <SplitLeft {...skillsSection} />
        <div className="skc" id="grps" {...R}>
          {skills.map((g) => (
            <div className="sk" key={g.group}>
              <h3>{g.group}</h3>
              <div className="chips">
                {g.items.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          ))}
          <div className="sk">
            <h3>Tools</h3>
            <div className="tools">
              {tools.map((t) => (
                <span key={t.name} title={t.name}>
                  <img src={t.logo} alt={t.name} width="24" height="24" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main className="frame" id="top">
        <Hero />
        <Info />
        <Gallery />
        <Ticker />
        <Experience />
        <Cases />
        <Skills />
        <Contact />
      </main>
      <Effects />
    </>
  );
}
