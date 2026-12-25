import { useEffect, useRef, useState } from 'react';
import Seal from '../components/Seal';
import GuillocheArt from '../components/GuillocheArt';
import { budgets, contact, formServices } from '../data/content';
import { rosette } from '../lib/note';
import { still } from '../lib/scroll';

const GROUP = { web: 'Website', pos: 'POS system', apps: 'Web app or SaaS', seo: 'SEO' };
const BY_NAME = { 'Online store': 'Online store', 'Mobile app': 'Mobile app' };
const EMPTY = { name: '', needs: [], budget: '', message: '' };

const back = (ctx, w, h) => {
  const R = Math.max(w, h) * 0.62;
  rosette(ctx, [{ r: 0.86, m: 22, w: { 24: 0.12 } }, { r: 0.6, m: 24, w: { 12: 0.16 } }, { r: 0.34, m: 20, w: { 12: 0.12 } }], w * 0.12, h * 0.86, R, '#9dbdff', 0.42, 0.9);
};

export default function Contact({ note }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState('');
  const letter = useRef(null);

  useEffect(() => {
    if (!note) return;
    const need = BY_NAME[note.name] || GROUP[note.group];
    setSent('');
    setForm((f) => ({
      ...f,
      needs: f.needs.includes(need) ? f.needs : [...f.needs, need],
      message: f.message.trim() && !f.message.startsWith('I’m interested in') ? f.message : `I’m interested in: ${note.name}${note.price ? ` (from $${note.price})` : ''}.\n`,
    }));
  }, [note]);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  };
  const done = [form.name.trim(), form.needs.length, form.budget, form.message.trim().length >= 10].map(Boolean);

  // There is no backend: the brief opens in the visitor's own WhatsApp or email app, ready to send.
  const send = (how) => (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Add your name so we know who is writing.';
    if (form.message.trim().length < 10) errs.message = 'Tell us a little about the project, one sentence is enough.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      letter.current.querySelector(errs.name ? '#name' : '#message').focus();
      return;
    }
    const text = [
      `Hello JAF-AURION, I’m ${form.name.trim()}.`,
      form.needs.length && `I need: ${form.needs.join(', ')}`,
      form.budget && `Budget: ${form.budget}`,
      '',
      form.message.trim(),
    ].filter((l) => l !== 0 && l !== false && l !== null && l !== undefined).join('\n');
    const url = how === 'whatsapp'
      ? `${contact.whatsapp}?text=${encodeURIComponent(text)}`
      : `mailto:${contact.email}?subject=${encodeURIComponent(`New project: ${form.name.trim()}`)}&body=${encodeURIComponent(text)}`;
    setSent(how);
    // the window has to open inside the click, or the browser blocks it
    if (how === 'whatsapp') window.open(url, '_blank', 'noopener');
    else setTimeout(() => { window.location.href = url; }, still() ? 0 : 900);
  };

  return (
    <section id="contact" className="contact" data-tone="dark">
      <GuillocheArt paint={back} className="contact-art" />
      <div className="wrap contact-in">
        <div className="contact-text">
          <h2>Tell us what you need built</h2>
          <p>Write a few lines and send them on WhatsApp or by email. You get ideas, a timeline and a clear price within 24 hours.</p>
          <ul className="channels">
            <li><a href={contact.whatsapp} target="_blank" rel="noreferrer"><span>WhatsApp or call</span>{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}><span>Email</span>{contact.email}</a></li>
            <li><a href={contact.instagram} target="_blank" rel="noreferrer"><span>Instagram</span>{contact.instagramHandle}</a></li>
          </ul>
        </div>

        <form className={`letter ${sent ? 'is-sent' : ''}`} ref={letter} onSubmit={send('whatsapp')} noValidate>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-e' : undefined} />
            {errors.name && <p className="error" id="name-e">{errors.name}</p>}
          </div>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="chips">
              {formServices.map((s) => {
                const on = form.needs.includes(s);
                return <button key={s} type="button" aria-pressed={on} onClick={() => set('needs', on ? form.needs.filter((x) => x !== s) : [...form.needs, s])}>{s}</button>;
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend>Budget</legend>
            <div className="chips">
              {budgets.map((b) => <button key={b} type="button" aria-pressed={form.budget === b} onClick={() => set('budget', form.budget === b ? '' : b)}>{b}</button>)}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="message">About the project</label>
            <textarea id="message" rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-e' : undefined} />
            {errors.message && <p className="error" id="message-e">{errors.message}</p>}
          </div>
          <div className="letter-foot">
            <div className="letter-send">
              <button type="submit" className="btn btn-blue">Send on WhatsApp</button>
              <button type="button" className="btn btn-paper" onClick={send('email')}>Send by email</button>
              <p role="status">{sent === 'whatsapp' && 'Sealed. WhatsApp opened with your message, press send there.'}{sent === 'email' && 'Sealed. Your email app opens with the message, press send there.'}</p>
            </div>
            <div className="stamp" aria-hidden="true">
              <svg viewBox="0 0 100 100">{done.map((d, i) => <circle key={i} cx="50" cy="50" r="47" pathLength="100" className={d ? 'on' : ''} style={{ transform: `rotate(${i * 90 - 88}deg)` }} />)}</svg>
              <Seal />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
