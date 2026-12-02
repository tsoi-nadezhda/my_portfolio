import { skillGroups } from '../data/shared';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();
  const { profile, about } = t;

  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section__title">{about.title}</h2>
        <div className="section__lead about-lead">
          {(Array.isArray(profile.about) ? profile.about : [profile.about]).map(
            (paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ),
          )}
        </div>

        <div className="skills-block">
          <h3 className="skills-block__title">{about.stack}</h3>
          <div className="grid grid--skills">
            {skillGroups.map((group) => (
              <article className="card" key={group.id}>
                <h4>{about.skillGroups[group.id]}</h4>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
