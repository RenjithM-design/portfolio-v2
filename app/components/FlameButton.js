// arrow shape (same path as the ArrowRight icon); filled by the flame shader like the reference arrows
const ARROW_MASK =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

// Pill button with the animated orange "liquid" rim (WebGL canvas, image fallback).
// `fill` = contact-form ("Send") style: full width, hover fills with the flame.
// Icons are drawn by the flame shader (as on the reference): one 20x20 canvas per icon, masked to its shape.
// `iconMask` = SVG markup for another shape (default: arrow); `icon` = a plain SVG icon instead.
export default function FlameButton({ href, label, external, small, fill, download, icon, iconMask, reveal, className = "" }) {
  const ext = external ? { target: "_blank", rel: "noopener" } : {};
  const cls = ["btn", small && "sm", fill && "fill", download && "dl", className].filter(Boolean).join(" ");
  const m = icon ? null : iconMask || ARROW_MASK;
  const mask = m ? { "--m": `url("data:image/svg+xml,${encodeURIComponent(m)}")` } : null;
  const one = (k) =>
    mask ? (
      <span key={k} className="fl" style={mask}>
        <canvas className="acv"></canvas>
      </span>
    ) : (
      <span key={k}>{icon}</span>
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
