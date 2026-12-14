import { Fragment } from "react";
import Link from "next/link";
import FlameButton from "./FlameButton";
import { ArrowUpRight, socialIcons } from "./Icons";
import { profile, socials, contact } from "../data";

export const R = { "data-r": "" }; // scroll-reveal marker
export const ext = { target: "_blank", rel: "noopener" };

export function Lines({ lines }) {
  return (Array.isArray(lines) ? lines : [lines]).map((l, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {l}
    </Fragment>
  ));
}

// Case card: image, category / platform, title with arrow. Opens the case study page.
export function CaseCard({ p }) {
  return (
    <Link className="case" href={`/case/${p.id}`}>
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
    </Link>
  );
}

// Flame-framed "Available for freelance" footer + legal row
// download icon shape, filled by the flame shader in the footer Resume button
const DOWNLOAD_MASK =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6.5 9.5 12 15l5.5-5.5M4 21h16"/></svg>';

export function Contact() {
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
                <FlameButton href={profile.resume} label={contact.resumeLabel} external small fill download iconMask={DOWNLOAD_MASK} />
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
