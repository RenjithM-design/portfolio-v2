import { ArrowRight } from "./Icons";

// Pill button with the animated orange "liquid" rim (WebGL canvas, image fallback).
// `fill` = contact-form ("Send") style: full width, hover fills with the flame.
// `iconMask` = SVG markup for the icon; the icon is then drawn by the flame shader (as on the reference),
// one small canvas per icon, masked to the icon's shape.
export default function FlameButton({ href, label, external, small, fill, download, icon, iconMask, reveal, className = "" }) {
  const ext = external ? { target: "_blank", rel: "noopener" } : {};
  const cls = ["btn", small && "sm", fill && "fill", download && "dl", className].filter(Boolean).join(" ");
  const ic = icon || <ArrowRight />;
  const mask = iconMask ? { "--m": `url("data:image/svg+xml,${encodeURIComponent(iconMask)}")` } : null;
  const one = (k) =>
    mask ? (
      <span key={k} className="fl" style={mask}>
        <canvas className="acv"></canvas>
      </span>
    ) : (
      <span key={k}>{ic}</span>
    );
  return (
    <a className={cls} href={href} {...ext} {...(reveal ? { "data-r": "" } : {})}>
      <canvas className="bcv" aria-hidden="true"></canvas>
      <b>{label}</b>
      <i aria-hidden="true">
        {one(1)}
        {one(2)}
      </i>
    </a>
  );
}
