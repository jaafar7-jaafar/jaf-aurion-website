import SplitNote from '../components/SplitNote';
import { ArrowOut } from '../components/Icons';
import { alsoBuilt, clients, kinora, pos } from '../data/content';
import { still, useScrub } from '../lib/scroll';

const base = process.env.PUBLIC_URL || '';
const Img = ({ src, w, h, alt = '', className = '' }) => <img src={`${base}${src}`} width={w} height={h} alt={alt} className={className} loading="lazy" decoding="async" />;

const Facts = ({ list }) => (
  <dl className="facts">
    {list.map((f) => (
      <div key={f.label}>
        <dt>{f.value}</dt>
        <dd>{f.label}</dd>
      </div>
    ))}
  </dl>
);

// Children with data-drift move at their own pace: the number is how far, in px, over the full pass.
const drift = (p, el) => {
  if (still()) return;
  el.querySelectorAll('[data-drift]').forEach((n) => { n.style.transform = `translate3d(0, ${((0.5 - p) * Number(n.dataset.drift)).toFixed(1)}px, 0)`; });
};

function Pos() {
  const ref = useScrub(drift);
  return (
    <section id="work" className="pos" data-tone="dark">
      <div className="wrap" ref={ref}>
        <div className="product-head">
          <h2>{pos.title}</h2>
          <p>{pos.lede}</p>
        </div>
        <div className="pos-stage">
          <figure className="till"><Img src="/work/aurion-pos.webp" w={1600} h={826} alt="The AURION POS selling screen in Arabic: products on the right, a bill of 8 items on the left, total $45.25 or 4,051,000 Lebanese pounds." /></figure>
          <figure className="till till-2" data-drift="90"><Img src="/work/aurion-daily.webp" w={1600} h={826} alt="The daily close: net sales, profit, and the cash expected in the drawer." /></figure>
        </div>
        <Facts list={pos.facts} />
        <SplitNote />
      </div>
    </section>
  );
}

function Kinora() {
  const ref = useScrub(drift);
  return (
    <section className="kinora" data-tone="dark" ref={ref}>
      <div className="wrap kinora-in">
        <div className="kinora-text">
          <h2>{kinora.title}</h2>
          <p>{kinora.lede}</p>
          <Facts list={kinora.facts} />
        </div>
        <div className="kinora-stage">
          <Img className="kinora-desk" src="/work/kinora-notes-dark.webp" w={1920} h={1280} alt="A Kinora session note: the body map with pain scores beside the written note." />
          <div className="phone kinora-a" data-drift="140"><Img src="/work/kinora-home.webp" w={720} h={1558} alt="The client's home screen: pain on arrival went from 8 to 3 out of 10." /></div>
          <div className="phone kinora-b" data-drift="-90"><Img src="/work/kinora-times.webp" w={720} h={1558} alt="Booking: a client picks one of the free times on Monday." /></div>
        </div>
        <p className="credit">
          Screens show a demo clinic with demo clients. <a href={kinora.credit.url} target="_blank" rel="noreferrer">{kinora.credit.text}</a>
        </p>
      </div>
    </section>
  );
}

function Client({ c }) {
  const ref = useScrub(drift);
  return (
    <article className={`client client-${c.id}`} ref={ref}>
      <div className="client-art">
        {c.desk && <Img className="client-desk" {...c.desk} alt={`${c.title} on a computer`} />}
        {c.phones.map((p, i) => (
          <div key={p.src} className="phone" data-drift={c.desk ? 70 : [60, -60, 60][i]}><Img {...p} alt={`${c.title} on a phone`} /></div>
        ))}
      </div>
      <div className="client-text">
        <h3>{c.title}</h3>
        <p className="kind">{c.kind}</p>
        <p>{c.text}</p>
        {c.url && <a className="go" href={c.url} target="_blank" rel="noreferrer">Visit the site <ArrowOut size={18} /></a>}
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <>
      <Pos />
      <Kinora />
      <section className="clients" data-tone="light">
        <div className="wrap">
          <h2>More work</h2>
          <div className="client-grid">{clients.map((c) => <Client key={c.id} c={c} />)}</div>
          <ul className="also">
            {alsoBuilt.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
