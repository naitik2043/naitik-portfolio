import TitleHeader from "../components/TitleHeader";
import { projects } from "../constants";

const ProjectPreview = ({ project, index }) => {
  if (!project.image) return null;

  return (
    <figure
      className={`project-preview project-preview-${index % 4}`}
      aria-label={`${project.title} screenshot preview`}
    >
      <div className="project-preview-images">
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} screenshot`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            const preview = event.currentTarget.closest(".project-preview");
            if (preview) preview.hidden = true;
          }}
        />
      </div>
      <figcaption className="project-preview-label">
        <span className="project-preview-dot" />
        Project preview
      </figcaption>
    </figure>
  );
};

const ProjectCard = ({ project, index, compact = false }) => (
  <article
    className={`project-card ${compact ? "project-card-compact" : "project-card-featured"}`}
    aria-labelledby={`project-title-${index + 1}`}
  >
    <ProjectPreview project={project} index={index} />

    <div className="project-card-body">
      <div className="project-card-meta">
        <span>{project.category}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>

      <h3 id={`project-title-${index + 1}`}>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      {!compact && (
        <ul className="project-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      <ul
        aria-label={`${project.title} technologies`}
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
            Live project <span aria-hidden="true">↗</span>
          </a>
        )}
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} source code on GitHub in a new tab`}
          className="project-link"
        >
          Source <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </article>
);

const ShowcaseSection = () => {
  const featuredProjects = projects.slice(0, 6);
  const additionalProjects = projects.slice(6);

  return (
    <section
      id="projects"
      className="w-full section-padding projects-section scroll-mt-32"
      aria-labelledby="projects-title"
    >
      <div className="max-w-7xl mx-auto">
        <div className="projects-section-topline">
          <span>Selected work</span>
          <span>{String(projects.length).padStart(2, "0")} projects</span>
        </div>

        <TitleHeader
          id="projects-title"
          title="Built with intent."
          sub="A selection of products, systems, and experiments shaped around real problems."
        />

        <div className="project-grid project-grid-featured">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <section className="additional-work" aria-labelledby="additional-work-title">
            <div className="additional-work-heading">
              <div>
                <p className="section-eyebrow">More from the workshop</p>
                <h3 id="additional-work-title">Additional projects</h3>
              </div>
              <span>{String(additionalProjects.length).padStart(2, "0")} projects</span>
            </div>

            <div className="project-grid project-grid-compact">
              {additionalProjects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index + featuredProjects.length}
                  compact
                />
              ))}
            </div>
          </section>
        )}

        <div className="projects-more">
          <p>Want to see the rest of my work and experiments?</p>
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
