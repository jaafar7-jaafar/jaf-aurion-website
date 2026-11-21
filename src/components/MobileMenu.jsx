import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, EnvelopeSimple, WhatsappLogo, InstagramLogo } from '@phosphor-icons/react';
import LocalTime from './LocalTime';
import { navLinks, contact } from '../data/content';
import { EASE_EXPO, EASE_IN_OUT, asset } from '../lib/motion';

/*
 * Mobile / tablet menu.
 * A floating panel that grows out of the Menu button as a circle, with kinetic links,
 * live status, a call-to-action card and one-tap contact. No blur filters → smooth on phones.
 */

export default function MobileMenu({ active, origin, onNavigate, onClose }) {
  const ORIGIN = origin;
  const radius = useMemo(() => Math.ceil(Math.hypot(window.innerWidth, window.innerHeight)) + 40, []);

  const item = (i) => ({
    initial: { y: '110%', rotate: 4 },
    animate: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE_EXPO, delay: 0.22 + i * 0.055 } },
    exit: { y: '110%', transition: { duration: 0.35, ease: EASE_IN_OUT } },
  });
  const fade = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_EXPO, delay } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  });

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-0 z-40 bg-abyss/80 lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.25 } }}
        onClick={onClose}
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-x-2 bottom-2 top-2 z-40 overflow-hidden rounded-[30px] border border-white/10 bg-navy-950 lg:hidden"
        initial={{ clipPath: `circle(22px at ${ORIGIN})` }}
        animate={{ clipPath: `circle(${radius}px at ${ORIGIN})`, transition: { duration: 0.85, ease: EASE_IN_OUT } }}
        exit={{ clipPath: `circle(22px at ${ORIGIN})`, transition: { duration: 0.65, ease: EASE_IN_OUT, delay: 0.2 } }}
      >
        {/* atmosphere */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_45%_at_90%_0%,rgba(31,123,255,0.42),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_0%_100%,rgba(95,212,255,0.14),transparent_70%)]" />
          <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(180deg,#000_0%,transparent_65%)]" />
          <img
            src={asset('/brand/logo-480.webp')}
            alt=""
            className="absolute -bottom-[18%] -right-[34%] w-[100%] max-w-[560px] animate-spin-slower opacity-[0.08]"
          />
        </div>

        <div className="relative flex h-full flex-col overflow-y-auto overscroll-contain px-5 pb-5 pt-[86px] xs:px-6">
          {/* status */}
          <motion.div {...fade(0.15)} className="flex items-center justify-between text-[12px] text-chrome-300">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping2 rounded-full bg-emerald-400" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for new projects
            </span>
            <span>
              Local <span className="text-white"><LocalTime /></span>
            </span>
          </motion.div>

          {/* links */}
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul>
              {navLinks.map((l, i) => {
                const on = active === l.id;
                return (
                  <li key={l.id} className="overflow-hidden">
                    <motion.a
                      {...item(i)}
                      href={`#${l.id}`}
                      onClick={onNavigate(l.id)}
                      className="group flex origin-bottom-left items-center gap-4 rounded-2xl py-1.5 active:opacity-70"
                    >
                      <span className={`serif-accent w-7 text-[17px] ${on ? 'text-glow' : 'text-chrome-500'}`}>{String(i + 1).padStart(2, '0')}</span>
                      <span
                        className={`font-display text-[clamp(2.1rem,10.5vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.045em] ${
                          on ? 'text-glow' : 'text-white'
                        }`}
                      >
                        {l.label}
                      </span>
                      {on ? (
                        <span className="ml-auto rounded-full border border-glow/30 bg-glow/10 px-2.5 py-1 text-[11px] font-medium text-glow-200">You're here</span>
                      ) : (
                        <ArrowUpRight size={20} className="ml-auto text-chrome-500" />
                      )}
                    </motion.a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA card */}
          <motion.a
            {...fade(0.5)}
            href="#contact"
            onClick={onNavigate('contact')}
            className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-[24px] bg-white p-5 text-ink active:scale-[0.98]"
          >
            <span>
              <span className="block text-[13px] text-ink-500">Have an idea?</span>
              <span className="mt-0.5 block font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.03em]">
                Let's build it <span className="serif-accent text-aurion-600">together.</span>
              </span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-expo group-active:rotate-45">
              <ArrowUpRight size={20} weight="bold" />
            </span>
          </motion.a>

          {/* quick contact + socials */}
          <motion.div {...fade(0.6)} className="mt-3 flex items-center gap-2">
            <a href={`mailto:${contact.email}`} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] text-[14px] font-medium text-white active:bg-white/10">
              <EnvelopeSimple size={18} weight="duotone" className="text-glow-300" /> Email
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] text-[14px] font-medium text-white active:bg-white/10">
              <WhatsappLogo size={18} weight="duotone" className="text-emerald-300" /> WhatsApp
            </a>
          </motion.div>
          <motion.a
            {...fade(0.7)}
            href={contact.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex h-12 items-center justify-between rounded-full px-4 text-[13px] text-chrome-300 active:bg-white/5"
          >
            <span className="flex items-center gap-2">
              <InstagramLogo size={18} weight="duotone" className="text-[#ff7ab6]" /> Follow us on Instagram
            </span>
            <span className="font-medium text-white">{contact.instagramHandle}</span>
          </motion.a>
        </div>
      </motion.div>
    </>
  );
}
