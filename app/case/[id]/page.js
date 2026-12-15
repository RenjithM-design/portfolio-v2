import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Effects from "../../components/Effects";
import Statement from "../../components/Statement";
import CaseHero from "../../components/CaseHero";
import FlameButton from "../../components/FlameButton";
import { R, CaseCard, Contact } from "../../components/Blocks";
import { ArrowUpRight } from "../../components/Icons";
import { projects, caseStudies, profile } from "../../data";

export function generateStaticParams() {
  return projects.filter((p) => caseStudies[p.id]).map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  return p ? { title: `${p.name} Template · ${profile.name}`, description: caseStudies[id]?.intro } : {};
}

const n2 = (i) => String(i + 1).padStart(2, "0");

// Heading (+ text, + button) on the left, numbered rows on the right
function Split({ title, text, cta, items, after }) {
  return (
    <section className="sec rule">
      <div className="split">
        <div className="left">
          <div className="blur" style={{ left: -20, top: -20 }}></div>
          <h2 className="h" {...R}>
            {title}
          </h2>
          {(text || cta) && (
            <div className="tx" {...R}>
              {text && <p className="sub">{text}</p>}
              {cta && <FlameButton {...cta} />}
            </div>
          )}
        </div>
        <div className="right">
          <ol className="nl" {...R}>
            {items.map((it, i) => (
              <li key={i}>
                <span className="nb">{n2(i)}</span>
                {it}
              </li>
            ))}
          </ol>
          {after}
        </div>
      </div>
    </section>
  );
}

export default async function CasePage({ params }) {
  const { id } = await params;
  const i = projects.findIndex((x) => x.id === id);
  const c = caseStudies[id];
  if (i < 0 || !c) notFound();
  const p = projects[i];
  const more = [1, 2].map((k) => projects[(i + k) % projects.length]);
  const live = { href: p.href, label: "View live template", external: true };

  return (
    <>
      <Nav onHome={false} />
      <main className="frame" id="top">
        <CaseHero src={c.hero} alt={`${p.name} template home page`} />

        <div className="cbody">

        <section className="ctitle">
          <h1 className="h" {...R}>
            {p.name}
            <br />
            Template
          </h1>
          <dl className="cmeta" {...R}>
            {c.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
            <div>
              <dt>Live site</dt>
              <dd>
                <a href={p.href} target="_blank" rel="noopener">
                  Visit
                  <ArrowUpRight stroke="currentColor" />
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <Split title="Challenge" text={c.intro} items={[<p key="c">{c.challenge}</p>]} />

        <Statement text={c.statement} />

        <Split
          title="Process"
          cta={live}
          items={c.process.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        />

        <div className="cgrid">
          {c.gallery.map((src, k) => (
            <div key={src}>
              <img src={src} alt={`${p.name} template screen ${k + 1}`} loading="lazy" />
            </div>
          ))}
        </div>

        <Split
          title="Design approach"
          text={c.approach}
          items={c.principles.map((d) => (
            <div key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
          after={
            <div className="stats" {...R}>
              {c.stats.map((s) => (
                <div key={s.label} className="stat">
                  <b>{s.value}</b>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          }
        />

        <Statement text={c.statement2} />

        <div className="cwide">
          <img src={c.wide} alt={`${p.name} template overview`} loading="lazy" />
        </div>

        <Split title="Results" text={c.conclusion} items={c.results.map((r) => <p key={r}>{r}</p>)} />

        <section className="sec rule" id="work">
          <div className="head2">
            <h2 className="h" {...R}>
              More cases
            </h2>
            <FlameButton href="/case" label="All cases" reveal />
          </div>
          <div className="cases two" {...R}>
            {more.map((m) => (
              <CaseCard key={m.id} p={m} />
            ))}
          </div>
        </section>

        <Contact />
        </div>
      </main>
      <Effects />
    </>
  );
}
