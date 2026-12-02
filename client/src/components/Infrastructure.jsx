import { useLanguage } from '../context/LanguageContext';

export default function Infrastructure() {
  const { t } = useLanguage();
  const { infrastructure: infra } = t;

  return (
    <section className="section section--alt" id="infrastructure">
      <div className="container">
        <h2 className="section__title">{infra.title}</h2>
        <p className="section__lead">{infra.lead}</p>

        <div className="infra-diagram" aria-hidden="true">
          <div className="infra-node infra-node--root">
            <strong>GitHub</strong>
            <span>{infra.diagram.source}</span>
          </div>
          <div className="infra-branches">
            <div className="infra-branch">
              <div className="infra-node">
                <strong>Vercel</strong>
                <span>React · Browser</span>
              </div>
            </div>
            <div className="infra-branch">
              <div className="infra-node">
                <strong>Render</strong>
                <span>Node.js API</span>
              </div>
              <div className="infra-node infra-node--leaf">
                <strong>Brevo</strong>
                <span>{infra.diagram.email}</span>
              </div>
            </div>
          </div>
        </div>

        <pre className="infra-ascii" aria-label={infra.diagramLabel}>
{`GitHub
   ├─→ Vercel  → React (browser)
   └─→ Render  → Node.js API
                    └─→ Brevo (email API)`}
        </pre>

        <div className="grid grid--2 infra-details">
          {infra.points.map((point) => (
            <article className="card" key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
