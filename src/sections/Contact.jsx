import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PaperPlaneTilt, CheckCircle, ArrowClockwise, StarFour } from '@phosphor-icons/react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import Marquee from '../components/Marquee';
import { contact, contactChannels, budgets, formServices } from '../data/content';
import { EASE_EXPO, asset } from '../lib/motion';

function Field({ label, id, error, textarea, ...props }) {
  const Comp = textarea ? 'textarea' : 'input';
  return (
    <div className="relative">
      <Comp
        id={id}
        name={id}
        placeholder=" "
        aria-invalid={Boolean(error)}
        className={`peer w-full resize-none rounded-2xl border bg-white/[0.04] px-4 pb-3 pt-6 text-[16px] text-white outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-transparent focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(95,212,255,0.12)] ${
          error ? 'border-rose-400/60' : 'border-white/10 focus:border-glow/60'
        }`}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-glow-300 transition-all duration-300 peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-chrome-400 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-glow-300"
      >
        {label}
      </label>
      {error && <p className="mt-1.5 pl-1 text-[12px] text-rose-300">{error}</p>}
    </div>
  );
}

function Chip({ on, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`h-10 rounded-full border px-4 text-[13px] transition-all duration-300 active:scale-95 ${
        on ? 'border-white bg-white font-medium text-ink' : 'border-white/12 border-white/10 text-chrome-200 hover:border-white/30 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

const EMPTY = { name: '', email: '', company: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [picked, setPicked] = useState([]);
  const [budget, setBudget] = useState('');
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    // clear a field's error as soon as the visitor starts fixing it
    setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er));
  };
  const toggle = (s) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) errs.message = 'A few more words about your project, please.';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // No backend yet: open the visitor's mail app with a pre-filled brief.
    // To receive submissions directly, swap this for Formspree / EmailJS / your API.
    const details = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      picked.length > 0 && `Services: ${picked.join(', ')}`,
      budget && `Budget: ${budget}`,
    ].filter(Boolean);
    const body = `${details.join('\n')}\n\n${form.message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`New project inquiry — ${form.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const reset = () => {
    setForm(EMPTY);
    setPicked([]);
    setBudget('');
    setSent(false);
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-8">
      {/* kinetic CTA */}
      <div aria-hidden className="border-y border-white/10 py-5 sm:py-8">
        <Marquee duration={30}>
          {['Let’s build', 'something', 'extraordinary'].map((w, i) => (
            <span key={w} className="flex items-center">
              <span
                className={`px-5 text-[17vw] leading-[1.05] sm:px-8 sm:text-[10vw] ${
                  i === 1 ? 'serif-accent text-glow' : i === 2 ? 'text-outline font-display font-semibold tracking-[-0.04em]' : 'text-chrome font-display font-semibold tracking-[-0.04em]'
                }`}
              >
                {w}
              </span>
              <img src={asset('/brand/logo-480.webp')} alt="" className="mx-2 h-[9vw] w-[9vw] shrink-0 animate-spin-slower rounded-full sm:h-[5vw] sm:w-[5vw]" />
            </span>
          ))}
        </Marquee>
      </div>

      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 h-[50rem] w-[80rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(31,123,255,0.22),transparent_65%)]" />

      <div className="container-x relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            label="Contact"
            title={[{ text: 'Tell us about' }, { br: true }, { text: 'your', className: '' }, { text: 'idea.', className: 'serif-accent text-glow pr-[0.05em]' }]}
            desc="Share a few details and we'll come back within 24 hours with ideas, a timeline and a clear quote. No pressure, no jargon."
          />

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {contactChannels.map(({ icon: Icon, label, value, href }, i) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-glow-200 transition-colors duration-500 group-hover:bg-white group-hover:text-ink">
                    <Icon size={20} weight="duotone" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] text-chrome-400">{label}</span>
                    <span className="mt-0.5 block break-words text-[15px] font-medium leading-snug text-white">{value}</span>
                  </span>
                </>
              );
              const cls = 'group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/25';
              return (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE_EXPO, delay: i * 0.08 }}
                >
                  {href ? (
                    <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>

        <motion.div
          className="relative rounded-[30px] border border-white/10 bg-navy-950 p-5 shadow-[0_40px_120px_-40px_rgba(31,123,255,0.5)] sm:p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: EASE_EXPO }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[30px]">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(31,123,255,0.3),transparent_65%)]" />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                className="relative flex min-h-[480px] flex-col items-center justify-center text-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE_EXPO }}
              >
                <motion.span
                  className="grid h-20 w-20 place-items-center rounded-full bg-white text-aurion"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
                >
                  <CheckCircle size={40} weight="fill" />
                </motion.span>
                <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">Your brief is ready.</h3>
                <p className="mt-3 max-w-sm text-[15px] text-chrome-300">We opened your email app with everything filled in. Hit send and we'll be in touch within 24 hours.</p>
                <button type="button" onClick={reset} className="mt-8 inline-flex items-center gap-2 text-[14px] text-glow-200 hover:text-white">
                  <ArrowClockwise size={16} /> Start another inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate className="relative space-y-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex items-center gap-2 text-[13px] text-chrome-300">
                  <StarFour size={14} weight="fill" className="text-glow" /> Project brief · takes 1 minute
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Your name" value={form.name} onChange={update} error={errors.name} autoComplete="name" />
                  <Field id="email" label="Email address" type="email" inputMode="email" value={form.email} onChange={update} error={errors.email} autoComplete="email" />
                </div>
                <Field id="company" label="Company (optional)" value={form.company} onChange={update} autoComplete="organization" />

                <fieldset>
                  <legend className="mb-3 text-[13px] font-medium text-chrome-200">What do you need?</legend>
                  <div className="flex flex-wrap gap-2">
                    {formServices.map((s) => (
                      <Chip key={s} on={picked.includes(s)} onClick={() => toggle(s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-3 text-[13px] font-medium text-chrome-200">Budget</legend>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <Chip key={b} on={budget === b} onClick={() => setBudget(budget === b ? '' : b)}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <Field id="message" label="Tell us about your project" textarea rows={5} value={form.message} onChange={update} error={errors.message} />

                <div className="flex flex-col-reverse items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <p className="text-[12px] text-chrome-400">We never share your details. No spam, ever.</p>
                  <Button type="submit" icon={PaperPlaneTilt} size="lg" variant="light" magnetic={false}>
                    Send inquiry
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
