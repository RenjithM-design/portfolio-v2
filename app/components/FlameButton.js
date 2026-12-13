import { ArrowRight } from "./Icons";

// Pill button with the animated orange "liquid" border (WebGL canvas, image fallback)
export default function FlameButton({ href, label, external, small, icon, reveal, className = "" }) {
  const ext = external ? { target: "_blank", rel: "noopener" } : {};
  return (
    <a className={`btn${small ? " sm" : ""}${className ? " " + className : ""}`} href={href} {...ext} {...(reveal ? { "data-r": "" } : {})}>
      <canvas className="bcv" aria-hidden="true"></canvas>
      <b>{label}</b>
      <i>{icon || <ArrowRight />}</i>
    </a>
  );
}
