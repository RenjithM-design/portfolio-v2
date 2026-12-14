// Large centred line between case sections; fades up into view like the reference
export default function Statement({ text }) {
  return (
    <section className="stmt rule">
      <div className="blur"></div>
      <h2 data-r="">{text}</h2>
    </section>
  );
}
