export default function Card({ type, title, meta, body, skills = [], status, href, hidden = false }) {
  return (
    <article className={hidden ? "card is-hidden" : "card"}>
      <p className="card__type">
        <span className={status === "completed" ? "dot dot--done" : "dot"} />
        {type}
      </p>
      <h3 className="card__title">{title}</h3>
      {meta && <p className="card__meta">{meta}</p>}
      <p className="card__body">{body}</p>
      {skills.length > 0 && (
        <div className="tags">
          {skills.map((s) => (
            <span className="tag" key={s}>{s}</span>
          ))}
        </div>
      )}
      {href && (
        <a className="card__link" href={href} target="_blank" rel="noopener noreferrer">
          {href.includes("github.com") ? "View on GitHub" : "View"} &rarr;
        </a>
      )}
    </article>
  );
}
