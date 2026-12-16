export default function ProjectCard({ project }) {
  return (
    <article className="window">
      <div className={"titlebar " + project.color}>
        <span className="dots"><i></i><i></i><i></i></span>
        {project.file}
      </div>
      <div className="win-body">
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <ul className="tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {project.live && (
          <a className="repo" href={project.live} target="_blank" rel="noreferrer">
            view live ↗
          </a>
        )}
        {project.link && (
          <a className="repo" href={project.link} target="_blank" rel="noreferrer">
            view repo ↗
          </a>
        )}
      </div>
    </article>
  );
}
