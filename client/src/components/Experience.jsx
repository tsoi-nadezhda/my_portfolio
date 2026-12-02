import { useLanguage } from '../context/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();
  const { experience: exp } = t;

  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <h2 className="section__title">{exp.title}</h2>

        <ol className="exp-timeline">
          {exp.items.map((item) => (
            <li className="exp-timeline__item" key={item.period + item.title}>
              <div className="exp-timeline__marker" aria-hidden="true" />
              <div className="exp-timeline__period">{item.period}</div>

              <article className="card exp-card">
                <h3 className="exp-card__title">{item.title}</h3>
                {(item.company || item.location) && (
                  <p className="exp-card__meta">
                    {[item.company, item.location].filter(Boolean).join(' · ')}
                  </p>
                )}

                {item.summary && <p className="exp-card__summary">{item.summary}</p>}

                <h4 className="exp-card__subtitle">{item.contributionsTitle}</h4>
                <ul className="list exp-card__list">
                  {item.contributions.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <ul className="tags tags--compact">
                  {item.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                {item.showProjectsLink && (
                  <a className="exp-card__link" href="#commercial-projects">
                    {exp.projectsLink}
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
