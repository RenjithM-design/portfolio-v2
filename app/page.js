import { Fragment } from "react";
import Nav from "./components/Nav";
import Gallery from "./components/Gallery";
import Effects from "./components/Effects";
import FlameButton from "./components/FlameButton";
import { ArrowUpRight, DownloadIcon, socialIcons } from "./components/Icons";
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
  contact,
} from "./data";

const R = { "data-r": "" }; // scroll-reveal marker
const ext = { target: "_blank", rel: "noopener" };

function Lines({ lines }) {
  return lines.map((l, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {l}
    </Fragment>
  ));
}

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
        <FlameButton href={cta.href} label={cta.label} external={cta.external} />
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

function CaseCard({ p }) {
  return (
    <a className="case" href={p.href} {...ext}>
      <canvas className="ccv" aria-hidden="true"></canvas>
      <div className="ci">
        <div className="im">
          <img src={p.image} alt={`${p.name} template`} loading="lazy" />
        </div>
        <div className="inf">
          <div className="meta">
            <span>{p.category}</span>
            <span>{p.platform}</span>
          </div>
          <div className="ln"></div>
          <h3>
            {p.name} Template
            <ArrowUpRight />
          </h3>
        </div>
      </div>
    </a>
  );
}

function Cases() {
  return (
    <section className="sec rule" id="work">
      <h2 className="h" {...R}>
        {casesSection.title}
      </h2>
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

function Contact() {
  return (
    <>
      <div className="ofoot" id="contact">
        <canvas className="flamecv" aria-hidden="true"></canvas>
        <div className="in">
          <div className="blur"></div>
          <h2 className="h" {...R}>
            <Lines lines={contact.title} />
          </h2>
          <div className="cbot" {...R}>
            <div>
              <p>Email</p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div>
              <p>Phone</p>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </div>
            <div className="fsoc">
              <p>Social</p>
              <div className="fsr">
                {socials.map((s) => {
                  const Icon = socialIcons[s.name];
                  return (
                    <a key={s.name} className="fsq" href={s.href} {...ext} aria-label={s.name}>
                      {Icon && <Icon style={s.name === "Behance" ? { width: 18, height: 18 } : undefined} />}
                    </a>
                  );
                })}
                <FlameButton href={profile.resume} label={contact.resumeLabel} external small icon={<DownloadIcon />} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="legal">
        <span>{profile.copyright}</span>
        <a className="ltop" href="#top">
          {contact.backToTop}
        </a>
      </div>
    </>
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
