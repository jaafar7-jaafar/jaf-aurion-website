import Micro from '../components/Micro';
import Seal from '../components/Seal';
import { ArrowUp } from '../components/Icons';
import { brand, contact, navLinks } from '../data/content';
import { link } from '../lib/scroll';

export default function Footer() {
  return (
    <footer className="foot" data-tone="dark">
      <div className="wrap">
        <div className="foot-top">
          <Seal className="foot-seal" title={`${brand.name} seal`} />
          <nav aria-label="Footer">
            {navLinks.map((l) => <a key={l.id} href={`#${l.id}`} onClick={link(l.id)}>{l.label}</a>)}
          </nav>
          <p>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.instagram} target="_blank" rel="noreferrer">{contact.instagramHandle}</a>
          </p>
          <a className="btn btn-line" href="/" onClick={link('')}>Back to top <ArrowUp /></a>
        </div>
        <p className="wordmark" aria-hidden="true">{brand.name}</p>
        <Micro />
        <p className="legal">© {new Date().getFullYear()} {brand.name}. Made in Lebanon, working worldwide.</p>
      </div>
    </footer>
  );
}
