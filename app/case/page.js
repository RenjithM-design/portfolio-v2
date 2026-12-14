import Nav from "../components/Nav";
import Effects from "../components/Effects";
import { R, Lines, CaseCard, Contact } from "../components/Blocks";
import { projects, caseStudies, casesPage, profile } from "../data";

export const metadata = {
  title: `Case studies · ${profile.name}`,
  description: casesPage.text,
};

// All case studies in one grid, same cards as the home page
export default function CasesPage() {
  const list = projects.filter((p) => caseStudies[p.id]);
  return (
    <>
      <Nav onHome={false} />
      <main className="frame" id="top">
        <section className="lhead">
          <div className="blur"></div>
          <div className="head2">
            <h1 className="h" {...R}>
              <Lines lines={casesPage.title} />
            </h1>
            <div {...R}>
              <span className="lcount">{String(list.length).padStart(2, "0")} projects</span>
              <p className="sub">{casesPage.text}</p>
            </div>
          </div>
        </section>
        <section className="sec lgrid" id="work">
          <div className="cases" {...R}>
            {list.map((p) => (
              <CaseCard key={p.id} p={p} />
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Effects />
    </>
  );
}
