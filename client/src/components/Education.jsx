import { useLanguage } from '../context/LanguageContext';

export default function Education() {
  const { t } = useLanguage();
  const { profile, about } = t;

  return (
    <section className="section" id="education">
      <div className="container">
        <h2 className="section__title">{about.education}</h2>
        <div className="grid grid--education">
          {profile.education.map((item) => (
            <article className="card" key={item.period + item.title}>
              <span className="timeline__period">{item.period}</span>
              <strong>{item.title}</strong>
              <p className="education-card__detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
