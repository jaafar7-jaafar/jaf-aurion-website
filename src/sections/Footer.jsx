import { motion } from 'framer-motion';
import { ArrowUp } from '@phosphor-icons/react';
import Magnetic from '../components/Magnetic';
import { brand, contact, navLinks, services, socials } from '../data/content';
import { useApp } from '../context/AppContext';
import { EASE_EXPO, asset } from '../lib/motion';

export default function Footer() {
  const { scrollTo } = useApp();
  const year = new Date().getFullYear();

  const go = (id) => (e) => {
    e.preventDefault();
    scrollTo(`#${id}`);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] pt-20">
      <div aria-hidden className="hairline absolute inset-x-0 top-0 h-px" />
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <img src={asset('/brand/logo-96.webp')} alt="" className="h-12 w-12 rounded-full" />
              <span className="text-chrome font-display text-lg font-semibold tracking-[0.16em]">{brand.name}</span>
            </div>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-chrome-400">
              Premium websites, web apps, SaaS, desktop software, POS systems and SEO — engineered with precision.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-chrome-300 transition-all duration-500 ease-expo hover:-translate-y-1 hover:border-glow/50 hover:text-glow-100"
                >
                  <Icon size={18} weight="duotone" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-[13px] font-medium text-chrome-400">Explore</p>
            <ul className="mt-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="inline-flex min-h-[40px] items-center text-[14px] text-chrome-300 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[13px] font-medium text-chrome-400">Services</p>
            <ul className="mt-3">
              {services.slice(0, 7).map((s) => (
                <li key={s.title}>
                  <a href="#services" onClick={go('services')} className="inline-flex min-h-[40px] items-center text-[14px] text-chrome-300 transition-colors hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="text-[13px] font-medium text-chrome-400">Contact</p>
            <ul className="mt-3 text-[14px] text-chrome-300">
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex min-h-[40px] items-center transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] items-center transition-colors hover:text-white">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] items-center transition-colors hover:text-white">
                  Instagram {contact.instagramHandle}
                </a>
              </li>
              <li className="flex min-h-[40px] items-center">{contact.location}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="relative mt-20 select-none overflow-hidden" aria-hidden>
        <motion.div
          className="flex justify-center whitespace-nowrap pb-[0.06em] font-display text-[16vw] font-semibold leading-[0.9] tracking-[-0.05em] sm:text-[14.5vw]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
        >
          {brand.name.split('').map((ch, i) => (
            <motion.span
              key={i}
              className={`inline-block ${ch === '-' ? 'text-glow' : 'text-chrome'}`}
              variants={{
                hidden: { y: '100%', opacity: 0 },
                show: { y: '0%', opacity: 1, transition: { duration: 1.2, ease: EASE_EXPO } },
              }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-abyss to-transparent" />
      </div>

      <div className="container-x relative flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] py-6 sm:flex-row">
        <p className="text-[12px] text-chrome-400">
          © {year} {brand.name}. All rights reserved.
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-chrome-500">Engineered with precision</p>
        <Magnetic>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-4 pr-2 text-[12px] text-chrome-200 transition-colors hover:border-glow/40"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center overflow-hidden rounded-full bg-white text-navy-900">
              <ArrowUp size={13} weight="bold" className="transition-transform duration-500 ease-expo group-hover:-translate-y-0.5" />
            </span>
          </button>
        </Magnetic>
      </div>
    </footer>
  );
}
