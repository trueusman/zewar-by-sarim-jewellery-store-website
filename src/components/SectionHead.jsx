export default function SectionHead({ title, link, children }) {
  return <div className="head"><h2>{title}</h2>{link && <a href={link}>View all</a>}{children}</div>;
}
