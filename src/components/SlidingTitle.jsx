const HALF = [0, 1, 2, 3, 4, 5, 6, 7];

/* A section title that slides past without an end: two equal halves, moved by exactly one half.
   Screen readers get the title once. */
export default function SlidingTitle({ title }) {
  return (
    <h2 className="sliding">
      <span className="sr">{title}</span>
      <span className="run" aria-hidden="true">
        {[0, 1].map(half => (
          <span key={half}>
            {HALF.map(i => <span key={i}>{title}<svg viewBox="0 0 34 34"><path d="M7 7h20v20H7zM17 2.9 31.1 17 17 31.1 2.9 17z" /></svg></span>)}
          </span>
        ))}
      </span>
    </h2>
  );
}
