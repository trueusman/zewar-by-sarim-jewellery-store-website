/* Moving icons. Shapes from Lucide (ISC), movements after lucide-animated (MIT): see public/licenses.txt.
   They draw themselves when they scroll into view, then each repeats its small movement (.perks in index.css). */
const line = d => <path key={d} className="line" pathLength="1" d={d} />;

const PERKS = [
  ["gem", "Made in silver", "Each piece is finished by hand.", <>
    <g className="stone">{["M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z", "M10.5 3 8 9l4 13 4-13-2.5-6", "M2 9h20"].map(line)}</g>
    <path className="glint" d="M23 -3.5v5M25.5 -1h-5" />
  </>],
  ["ruler", "In your size", "Tell us your size, or ask and we will help.", <>
    {line("M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z")}
    {["m8.5 6.5 2-2", "m11.5 9.5 2-2", "m14.5 12.5 2-2", "m17.5 15.5 2-2"].map((d, i) => <path key={d} className="mark" style={{ "--n": i }} d={d} />)}
  </>],
  ["chat", "Price on WhatsApp", "Send us the piece and we reply with the price.", <>
    {line("M7.9 20A9 9 0 1 0 4 16.1L2 22Z")}
    {[8, 12, 16].map((x, i) => <path key={x} className="dot" style={{ "--n": i }} d={`M${x} 12h.01`} />)}
  </>],
  ["truck", "Delivery", "We share the details before you order.", <>
    {[8, 11, 14].map((y, i) => <path key={y} className="wind" style={{ "--n": i }} d={`M${i === 1 ? -7 : -5} ${y}h${i === 1 ? 6 : 4}`} />)}
    <g className="body">{["M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", "M15 18H9", "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"].map(line)}</g>
    {["M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0", "M19 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0"].map(line)}
  </>]
];

export default function Perks() {
  return (
    <section className="wrap perks" aria-label="Why order from us">
      {PERKS.map(([id, title, text, drawing], i) => (
        <div key={id} className={id} style={{ "--i": i }}>
          <span className="frame" aria-hidden="true">
            <svg className="rim" viewBox="0 0 34 34"><path d="M7 7h20v20H7zM17 2.9 31.1 17 17 31.1 2.9 17z" /></svg>
            <svg className="icon" viewBox="0 0 24 24">{drawing}</svg>
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}
