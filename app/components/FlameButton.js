import { ArrowRight } from "./Icons";

// Pill button with the animated orange "liquid" rim (WebGL canvas, image fallback).
// `fill` = contact-form style hover (inside fills with the flame); `download` slides the icon vertically.
export default function FlameButton({ href, label, external, small, fill, download, icon, reveal, className = "" }) {
  const ext = external ? { target: "_blank", rel: "noopener" } : {};
  const cls = ["btn", small && "sm", fill && "fill", download && "dl", className].filter(Boolean).join(" ");
  const ic = icon || <ArrowRight />;
  return (
    <a className={cls} href={href} {...ext} {...(reveal ? { "data-r": "" } : {})}>
      <canvas className="bcv" aria-hidden="true"></canvas>
      <b>{label}</b>
      <i aria-hidden="true">
        <span>{ic}</span>
        <span>{ic}</span>
      </i>
    </a>
  );
}
