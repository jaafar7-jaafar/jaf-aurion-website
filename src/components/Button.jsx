import { ArrowUpRight } from '@phosphor-icons/react';
import Magnetic from './Magnetic';
import TextRoll from './TextRoll';
import { useApp } from '../context/AppContext';

/*
 * Pill button: liquid colour fill rises on hover, label rolls, arrow spins.
 * variants: light (white) · blue · ghost (on dark) · dark (on light sections) · outline-dark
 */
const variants = {
  light: { base: 'bg-white text-ink', fill: 'bg-aurion', hoverText: 'group-hover:text-white', icon: 'bg-ink text-white' },
  blue: { base: 'bg-aurion text-white shadow-[0_12px_40px_-12px_rgba(31,123,255,0.9)]', fill: 'bg-white', hoverText: 'group-hover:text-ink', icon: 'bg-white text-ink' },
  ghost: { base: 'border border-white/20 text-white', fill: 'bg-white', hoverText: 'group-hover:text-ink', icon: 'bg-white/10 text-white group-hover:bg-ink group-hover:text-white' },
  dark: { base: 'bg-ink text-white', fill: 'bg-aurion', hoverText: '', icon: 'bg-white text-ink' },
  'outline-dark': { base: 'border border-ink/15 text-ink', fill: 'bg-ink', hoverText: 'group-hover:text-white', icon: 'bg-ink/5 text-ink group-hover:bg-white group-hover:text-ink' },
};

const sizes = {
  sm: { box: 'h-10 pl-4 pr-1.5 text-[13px] gap-3', icon: 'h-7 w-7', i: 13 },
  md: { box: 'h-12 pl-5 pr-1.5 text-[14px] gap-4', icon: 'h-9 w-9', i: 15 },
  lg: { box: 'h-14 pl-6 pr-2 text-[15px] gap-5', icon: 'h-10 w-10', i: 16 },
};

export default function Button({
  href,
  onClick,
  children,
  variant = 'light',
  size = 'md',
  icon: Icon = ArrowUpRight,
  className = '',
  type = 'button',
  magnetic = true,
  ...rest
}) {
  const { scrollTo } = useApp();
  const v = variants[variant];
  const s = sizes[size];

  const content = (
    <>
      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0 h-full translate-y-[101%] rounded-t-[50%] transition-[transform,border-radius] duration-700 ease-expo group-hover:translate-y-0 group-hover:rounded-none ${v.fill}`}
      />
      <span className={`relative z-[1] font-medium transition-colors duration-500 ${v.hoverText}`}>
        <TextRoll>{children}</TextRoll>
      </span>
      <span className={`relative z-[1] grid ${s.icon} shrink-0 place-items-center rounded-full transition-colors duration-500 ${v.icon}`}>
        <Icon size={s.i} weight="bold" className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
      </span>
    </>
  );

  const cls = `group relative inline-flex select-none items-center justify-between overflow-hidden whitespace-nowrap rounded-full transition-transform duration-300 active:scale-[0.97] ${v.base} ${s.box} ${className}`;

  const handleClick = (e) => {
    if (href && href.startsWith('#')) {
      e.preventDefault();
      scrollTo(href);
    }
    onClick?.(e);
  };

  const el = href ? (
    <a href={href} onClick={handleClick} className={cls} {...rest}>
      {content}
    </a>
  ) : (
    <button type={type} onClick={handleClick} className={cls} {...rest}>
      {content}
    </button>
  );

  return magnetic ? <Magnetic strength={0.18}>{el}</Magnetic> : el;
}
