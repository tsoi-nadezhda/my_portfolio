import { personalProjectLinks, personalProjectTech } from '../data/shared';
import { useLanguage } from '../context/LanguageContext';

function ProjectLinks({ projectId, labels, buttons }) {
  const links = personalProjectLinks[projectId] ?? {};

  const defs = [
    { key: 'github', href: links.github, label: labels.github, external: true },
    { key: 'live', href: links.live, label: labels.live, external: true },
  ].filter((item) => buttons.includes(item.key));

  if (defs.length === 0) return null;

  return (
    <div className="project-card__actions">
      {defs.map((item) =>
        item.href ? (
          <a
            key={item.key}
            className="btn btn--ghost btn--small"
            href={item.href}
            {...(item.external
              ? { target: '_blank', rel: 'noreferrer noopener' }
              : {})}
          >
            {item.label}
          </a>
        ) : (
          <span
            key={item.key}
            className="btn btn--ghost btn--small btn--pending"
            title="Link coming soon"
          >
            {item.label}
          </span>
        ),
      )}
    </div>
  );
}

function ProjectCard({ project, contributionLabel, techMap }) {
  return (
    <article className="card project-card">
      <span className="project-card__type">{project.type}</span>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div>
        <h4>{contributionLabel}</h4>
        <ul className="list">
          {project.personal.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="tags tags--compact">
        {(techMap[project.id] ?? []).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </article>
  );
}

function PersonalCard({ project, projects }) {
  const featuresTitle =
    project.featuresKind === 'scope' ? projects.projectScope : projects.keyFeatures;

  return (
    <article className="card project-card" id={`personal-${project.id}`}>
      <div className="project-card__meta">
        <span className="project-card__type">{project.type}</span>
        {project.status && <span className="project-card__status">{project.status}</span>}
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div>
        <h4>{featuresTitle}</h4>
        <ul className="list">
          {project.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="tags tags--compact">
        {(personalProjectTech[project.id] ?? []).map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
      <ProjectLinks
        projectId={project.id}
        labels={projects.links}
        buttons={project.buttons}
      />
    </article>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const { projects } = t;

  return (
    <>
      <section className="section" id="projects">
        <div className="container">
          <h2 className="section__title">{projects.personalTitle}</h2>
          <p className="section__lead">{projects.personalLead}</p>
          <div className="grid grid--projects">
            {projects.personalItems.map((project) => (
              <PersonalCard key={project.id} project={project} projects={projects} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="commercial-projects">
        <div className="container">
          <h2 className="section__title">{projects.commercialTitle}</h2>
          <p className="section__lead">{projects.commercialLead}</p>
          <div className="grid grid--projects">
            {projects.commercialItems.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                contributionLabel={projects.contribution}
                techMap={projects.tech}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="educational-projects">
        <div className="container">
          <h2 className="section__title">{projects.educationalTitle}</h2>
          <p className="section__lead">{projects.educationalLead}</p>
          <div className="grid grid--projects">
            {projects.educationalItems.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                contributionLabel={projects.contribution}
                techMap={projects.tech}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
