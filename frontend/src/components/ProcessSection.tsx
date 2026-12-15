import { PROCESS_STEPS } from '../data/siteData';

export function ProcessSection() {
  return (
    <section className="sec" id="process" aria-labelledby="prT">
      <div className="wrap">
        <div className="sec-h" data-reveal>
          <span className="eyebrow">How We Work</span>
          <h2 id="prT">From problem to measurable outcome, in six phases</h2>
        </div>

        <ol className="steps">
          {PROCESS_STEPS.map((step) => (
            <li key={step.id} data-reveal>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
