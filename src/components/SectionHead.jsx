/* The title above a section, with an optional link or button on the right */
/* main: this is the title of the whole page */
export default function SectionHead({ title, link, children, main }) {
  const Title = main ? "h1" : "h2";
  return <div className="head"><Title>{title}</Title>{link && <a href={link}>View all</a>}{children}</div>;
}
