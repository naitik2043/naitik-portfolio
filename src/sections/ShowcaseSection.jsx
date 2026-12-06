import TitleHeader from "../components/TitleHeader";
import { projects } from "../constants";

const ProjectPreview = ({ project, index }) => (
  <div
    className={`project-preview project-preview-${index % 4}`}
    role="img"
    aria-label={project.imageAlt || `${project.title} project preview`}
  >
    <div className="project-preview-grid" aria-hidden="true" />
    <div className="project-preview-fallback" aria-hidden="true">
      <span>{project.title.slice(0, 2).toUpperCase()}</span>
      <small>{project.category}</small>
    </div>
    {project.image && (
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
    )}
    <span className="project-preview-label">
      <span className="project-preview-dot" />
      {project.image ? "Screenshot preview" : project.liveUrl ? "Live demo available" : "Repository project"}
    </span>
  </div>
);

const ShowcaseSection = () => {
  return (
    <section
      id="projects"
      className="w-full section-padding scroll-mt-32"
      aria-labelledby="projects-title"
    >
      <div className="max-w-7xl mx-auto">
        <TitleHeader
          id="projects-title"
          title="Selected work"
          sub="Products, infrastructure, and applied machine learning built around real problems."
        />

        <div className="project-grid mt-14">
          {projects.map((project, index) => (
            <article key={project.title} className="project-card group">
              <ProjectPreview project={project} index={index} />

              <div className="project-card-body">
                <div className="project-card-meta">
                  <span>{project.category}</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <ul
                  aria-label={project.title + " technologies"}
                  className="project-tags"
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live ${project.title} project in a new tab`}
                      className="project-link project-link-primary"
                    >
                      Visit live project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub in a new tab`}
                    className="project-link"
                  >
                    Source on GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-more">
          <p>More experiments, coursework, and open-source work live on GitHub.</p>
          <a
            href="https://github.com/naitik2043?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link project-link-primary"
          >
            Browse all repositories <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
