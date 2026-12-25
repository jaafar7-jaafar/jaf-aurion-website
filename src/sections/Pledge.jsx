import Micro from '../components/Micro';
import { facts } from '../data/content';

export default function Pledge() {
  return (
    <section className="promise" data-tone="light">
      <div className="wrap">
        <p className="promise-text">A seal means someone stands behind the work. We design it, build it, test it, and we are still here after it goes live.</p>
        <Micro />
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
