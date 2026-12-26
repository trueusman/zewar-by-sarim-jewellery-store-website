export default function SectionHead({ title, link }) {
  return <div className="head"><h2>{title}</h2>{link && <a href={link}>View all</a>}</div>;
}
