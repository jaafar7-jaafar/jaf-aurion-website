import { faqs } from '../data/content';

export default function Questions() {
  return (
    <section id="questions" className="questions" data-tone="light">
      <div className="wrap">
        <h2>Questions people ask first</h2>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
