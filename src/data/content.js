/**
 * JAF-AURION — site content.
 * Everything editable lives here: contact details, stats, services, projects, packages, FAQ.
 * Items marked  TODO  are placeholders — replace them with your real data before going live.
 */
import {
  Browsers,
  AppWindow,
  Desktop,
  CashRegister,
  DeviceMobile,
  ChartLineUp,
  ShoppingBagOpen,
  PenNib,
  Robot,
  ShieldCheck,
  Compass,
  Palette,
  Code,
  RocketLaunch,
  TrendUp,
  EnvelopeSimple,
  WhatsappLogo,
  Clock,
  InstagramLogo,
  ForkKnife,
  Storefront,
  Heartbeat,
  Buildings,
  GraduationCap,
  Truck,
  Lightning,
  CloudArrowUp,
} from '@phosphor-icons/react';

export const brand = {
  name: 'JAF-AURION',
  tagline: 'Digital Solutions Agency',
};

// Phone is assumed to be Lebanese (+961). Change COUNTRY_CODE if that's not right.
const COUNTRY_CODE = '961';
const LOCAL_NUMBER = '76122418';

export const contact = {
  email: 'jafaurion@gmail.com',
  phone: `+${COUNTRY_CODE} 76 122 418`,
  whatsapp: `https://wa.me/${COUNTRY_CODE}${LOCAL_NUMBER}`,
  instagram: 'https://instagram.com/jaf_aurion',
  instagramHandle: '@jaf_aurion',
  location: 'Remote-first · Worldwide',
  hours: 'We reply within 24h',
};

export const contactChannels = [
  { icon: EnvelopeSimple, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: WhatsappLogo, label: 'WhatsApp / Call', value: contact.phone, href: contact.whatsapp },
  { icon: InstagramLogo, label: 'Instagram', value: contact.instagramHandle, href: contact.instagram },
  { icon: Clock, label: 'Response', value: contact.hours },
];

export const socials = [
  { icon: InstagramLogo, label: 'Instagram', href: contact.instagram },
  { icon: WhatsappLogo, label: 'WhatsApp', href: contact.whatsapp },
  { icon: EnvelopeSimple, label: 'Email', href: `mailto:${contact.email}` },
];

export const navLinks = [
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'packages', label: 'Packages' },
  { id: 'contact', label: 'Contact' },
];

// TODO: replace with your real numbers
export const stats = [
  { value: 150, suffix: '+', label: 'Projects launched' },
  { value: 98, suffix: '%', label: 'Clients who come back' },
  { value: 12, suffix: '', label: 'Countries served' },
  { value: 24, suffix: '/7', label: 'Care & monitoring' },
];

export const industries = [
  { icon: ForkKnife, label: 'Restaurants' },
  { icon: Storefront, label: 'Retail' },
  { icon: Heartbeat, label: 'Healthcare' },
  { icon: Buildings, label: 'Real estate' },
  { icon: ShoppingBagOpen, label: 'E-commerce' },
  { icon: RocketLaunch, label: 'Startups' },
  { icon: GraduationCap, label: 'Education' },
  { icon: Truck, label: 'Logistics' },
];

export const ribbonServices = ['Websites', 'Web Apps', 'SaaS', 'SEO', 'POS Systems', 'Desktop Apps', 'E-commerce', 'Mobile Apps', 'UI/UX', 'AI Automation'];

export const techStack = ['React', 'Next.js', 'Node.js', 'TypeScript', 'Laravel', 'Electron', '.NET', 'Flutter', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Stripe', 'Figma'];

/**
 * color — accent used by the service's illustration
 * chips — small floating labels in the illustration
 */
export const services = [
  {
    icon: Browsers,
    title: 'Websites',
    color: '#5fd4ff',
    desc: 'Cinematic company sites, landing pages and portfolios that load in a blink and turn visitors into customers.',
    tags: ['Corporate', 'Landing pages', 'Portfolios', 'CMS'],
    chips: ['Lighthouse 100', 'Loads in 0.8s', '+64% leads'],
  },
  {
    icon: AppWindow,
    title: 'Web Apps & SaaS',
    color: '#8b9dff',
    desc: 'Portals, dashboards and subscription products with billing, roles and analytics — from MVP to market leader.',
    tags: ['SaaS', 'Dashboards', 'Billing', 'APIs'],
    chips: ['12,480 users', 'Stripe billing', 'Uptime 99.99%'],
  },
  {
    icon: CashRegister,
    title: 'POS Systems',
    color: '#ff9f43',
    desc: 'Fast point-of-sale for shops and restaurants: inventory, branches, staff, receipts and live reports — online or offline.',
    tags: ['Retail', 'Restaurants', 'Inventory', 'Multi-branch'],
    chips: ['Checkout 3.2s', 'Works offline', '4 branches live'],
  },
  {
    icon: ChartLineUp,
    title: 'SEO & Growth',
    color: '#3ee08f',
    desc: 'Technical SEO, content and local search that move you to page one — and keep you there month after month.',
    tags: ['Technical SEO', 'Local SEO', 'Content', 'Analytics'],
    chips: ['Rank #1', '+310% traffic', 'Core Web Vitals ✓'],
  },
  {
    icon: Desktop,
    title: 'Desktop Apps',
    color: '#6fb2ff',
    desc: 'Native-feeling Windows and macOS software for clinics, warehouses and offices — secure, fast, offline-first.',
    tags: ['Windows', 'macOS', 'Offline-first'],
    chips: ['Auto-updates', 'Encrypted sync', '−60% admin time'],
  },
  {
    icon: ShoppingBagOpen,
    title: 'E-commerce',
    color: '#ff7ab6',
    desc: 'Stores that feel like luxury boutiques, with one-tap checkout, payments and inventory that syncs everywhere.',
    tags: ['Stores', 'Payments', 'Checkout'],
    chips: ['+214% revenue', 'Apple Pay', 'Cart saved'],
  },
  {
    icon: DeviceMobile,
    title: 'Mobile Apps',
    color: '#2ee6d6',
    desc: 'iOS and Android apps with silky interactions, push notifications and one shared codebase.',
    tags: ['iOS', 'Android', 'Cross-platform'],
    chips: ['4.9 ★ rating', 'Push ready', 'iOS + Android'],
  },
  {
    icon: PenNib,
    title: 'UI/UX & Branding',
    color: '#c79bff',
    desc: 'Identities, design systems and product UX with the kind of finish people remember.',
    tags: ['Design systems', 'Identity', 'Prototypes'],
    chips: ['Design system', 'Motion specs', 'Brand kit'],
  },
  {
    icon: Robot,
    title: 'AI & Automation',
    color: '#4ff0c0',
    desc: 'Chatbots, smart workflows and AI features that quietly save your team hours every single day.',
    tags: ['Chatbots', 'Workflows', 'Integrations'],
    chips: ['24/7 assistant', '−12h / week', 'GPT-ready'],
  },
  {
    icon: ShieldCheck,
    title: 'Cloud, Hosting & Care',
    color: '#38bdf8',
    desc: 'Secure hosting, backups, monitoring and maintenance — so your product never sleeps and never breaks.',
    tags: ['Hosting', 'Security', 'Backups', 'Maintenance'],
    chips: ['Daily backups', 'SSL + WAF', 'Monitored 24/7'],
  },
];

/**
 * TODO: replace with your real case studies.
 * visual: store | pos | dashboard | desktop | realty | delivery  (rendered as detailed, animated UI mockups)
 * bg: artwork background gradient for the card
 */
export const projects = [
  {
    title: 'Nexora',
    subtitle: 'Luxury watch boutique',
    category: 'E-commerce',
    year: '2026',
    desc: 'A headless storefront with cinematic product storytelling, one-tap checkout and real-time stock across 3 showrooms.',
    result: '+214%',
    resultLabel: 'online revenue',
    stack: ['Next.js', 'Stripe', 'Headless CMS'],
    visual: 'store',
    accent: '#d9b77e',
    bg: 'linear-gradient(135deg, #2a2116 0%, #120e09 55%, #070605 100%)',
  },
  {
    title: 'Qasr POS',
    subtitle: 'Restaurant chain point-of-sale',
    category: 'POS System',
    year: '2025',
    desc: 'Touch-first POS with kitchen display, table maps, offline mode and live analytics for every branch.',
    result: '3.2s',
    resultLabel: 'average checkout',
    stack: ['Electron', 'React', 'SQLite', 'Cloud Sync'],
    visual: 'pos',
    accent: '#ff9f43',
    bg: 'linear-gradient(135deg, #3a1d0b 0%, #1a0d06 55%, #0a0604 100%)',
  },
  {
    title: 'Pulse Metrics',
    subtitle: 'Retail analytics SaaS',
    category: 'SaaS Platform',
    year: '2025',
    desc: 'Multi-tenant analytics with subscription billing, team roles and AI-generated weekly insights.',
    result: '4.8k',
    resultLabel: 'businesses onboard',
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    visual: 'dashboard',
    accent: '#9b7bff',
    bg: 'linear-gradient(135deg, #24164a 0%, #110b26 55%, #07061a 100%)',
  },
  {
    title: 'Atlas Clinic',
    subtitle: 'Clinic management suite',
    category: 'Desktop App',
    year: '2025',
    desc: 'Appointments, patient files, billing and pharmacy stock in one fast desktop app that works even offline.',
    result: '−60%',
    resultLabel: 'admin time',
    stack: ['.NET', 'SQL Server', 'Cloud Backup'],
    visual: 'desktop',
    accent: '#2ee6c4',
    bg: 'linear-gradient(135deg, #0b3330 0%, #071a1a 55%, #040d0e 100%)',
  },
  {
    title: 'Lumen Realty',
    subtitle: 'Real-estate website & SEO',
    category: 'Website + SEO',
    year: '2024',
    desc: 'A property platform rebuilt for speed and search — structured data, local SEO and a perfect Lighthouse score.',
    result: '+310%',
    resultLabel: 'organic traffic',
    stack: ['Next.js', 'Schema.org', 'Core Web Vitals'],
    visual: 'realty',
    accent: '#d9773f',
    bg: 'linear-gradient(135deg, #f3e7d6 0%, #e8d6bf 60%, #d9c2a5 100%)',
  },
  {
    title: 'Orbit Go',
    subtitle: 'Delivery & logistics apps',
    category: 'Mobile App',
    year: '2026',
    desc: 'Customer app, driver app and dispatch dashboard with live tracking and smart routing.',
    result: '120k',
    resultLabel: 'orders / month',
    stack: ['Flutter', 'Node.js', 'Maps API'],
    visual: 'delivery',
    accent: '#b6f03c',
    bg: 'linear-gradient(135deg, #1d3311 0%, #0d1a08 55%, #060c04 100%)',
  },
];

export const processSteps = [
  {
    icon: Compass,
    title: 'Discover',
    time: 'Week 1',
    desc: 'We sit with you, learn your business and your customers, then map scope, architecture and what success looks like.',
    deliverables: ['Workshop', 'Roadmap', 'Architecture'],
  },
  {
    icon: Palette,
    title: 'Design',
    time: 'Weeks 2–3',
    desc: 'Ideas become high-fidelity, motion-rich screens you can click through — refined together until they feel right.',
    deliverables: ['UX flows', 'UI & motion', 'Prototype'],
  },
  {
    icon: Code,
    title: 'Build',
    time: 'Weeks 3–8',
    desc: 'Clean, tested code in weekly sprints, with a live preview link so you watch your product come alive.',
    deliverables: ['Sprints', 'QA', 'Staging'],
  },
  {
    icon: RocketLaunch,
    title: 'Launch',
    time: 'Launch week',
    desc: 'Speed tuning, SEO, security hardening, training — then a calm, zero-downtime go-live.',
    deliverables: ['Deploy', 'SEO setup', 'Training'],
  },
  {
    icon: TrendUp,
    title: 'Grow',
    time: 'Ongoing',
    desc: 'We stay on your team: monitoring, improvements, new features and growth experiments every month.',
    deliverables: ['Monitoring', 'Care plan', 'Growth'],
  },
];

/**
 * Pricing — projects start from $250.
 * `price: null` renders "Custom": quoted after a free discovery call.
 */
export const startingPrice = '250';

export const packageGroups = [
  {
    id: 'web',
    label: 'Websites',
    icon: Browsers,
    tiers: [
      {
        name: 'Landing Page',
        featured: true,
        badge: 'Best way to start',
        tagline: 'A stunning one-page website that presents your business and turns visitors into customers.',
        price: '250',
        unit: 'one-time',
        features: ['Premium one-page design', 'Mobile-first & lightning fast', 'Scroll animations & micro-interactions', 'Contact form + WhatsApp button', 'Basic on-page SEO', 'Free support after launch'],
      },
      {
        name: 'Business Website',
        tagline: 'A complete multi-page website for companies ready to grow online.',
        price: null,
        unit: 'custom quote',
        features: ['Multiple custom-designed pages', 'CMS — edit your content yourself', 'Advanced motion & 3D accents', 'Blog, galleries & lead forms', 'Technical SEO + Analytics', 'Multilingual (EN / AR / FR)'],
      },
      {
        name: 'E-commerce Store',
        tagline: 'An online store with payments, stock and a checkout that sells.',
        price: null,
        unit: 'custom quote',
        features: ['Product catalogue & categories', 'Online payments & checkout', 'Inventory & order management', 'Discounts & coupons', 'Customer accounts', 'SEO-ready product pages'],
      },
    ],
  },
  {
    id: 'pos',
    label: 'POS Systems',
    icon: CashRegister,
    tiers: [
      {
        name: 'Basic POS',
        tagline: 'Fast, reliable point-of-sale for shops, cafés and small stores.',
        price: '250',
        unit: 'one-time',
        features: ['Touch-friendly sales screen', 'Products, categories & barcodes', 'Receipt printing & cash drawer', 'Daily sales reports', 'Works offline', 'Installation & training'],
      },
      {
        name: 'Restaurant POS',
        featured: true,
        badge: 'Built for restaurants',
        tagline: 'Everything a restaurant needs: tables, kitchen orders and fast checkout.',
        price: '350',
        unit: 'one-time',
        features: ['Table map · dine-in, takeaway & delivery', 'Kitchen order printing', 'Menu with modifiers & combos', 'Split bills & discounts', 'Staff accounts & shift reports', 'Works offline · installation & training'],
      },
      {
        name: 'Custom POS & Desktop',
        tagline: 'Multi-branch control, inventory, or fully bespoke desktop software.',
        price: null,
        unit: 'custom quote',
        features: ['Multi-branch & cloud sync', 'Inventory, suppliers & purchasing', 'Owner dashboard (web & mobile)', 'Hardware integrations', 'Custom reports & exports', 'Long-term maintenance'],
      },
    ],
  },
  {
    id: 'apps',
    label: 'Web Apps & SaaS',
    icon: CloudArrowUp,
    tiers: [
      {
        name: 'Web App',
        tagline: 'Custom portals, dashboards and internal tools built around your business.',
        price: null,
        unit: 'custom quote',
        features: ['Discovery & UX flows', 'Admin panel & dashboards', 'Login, roles & permissions', 'APIs & integrations', 'Cloud deployment', 'Support after launch'],
      },
      {
        name: 'SaaS Platform',
        featured: true,
        badge: 'Scale-ready',
        tagline: 'A subscription product built to onboard and bill thousands of customers.',
        price: null,
        unit: 'custom quote',
        features: ['Multi-tenant architecture', 'Subscriptions & billing', 'Analytics & reports', 'Automated tests & CI/CD', 'Emails & notifications', 'Monitoring & scaling'],
      },
      {
        name: 'Mobile App',
        tagline: 'iOS and Android apps with one shared codebase and silky interactions.',
        price: null,
        unit: 'custom quote',
        features: ['iOS + Android', 'Push notifications', 'Payments & maps', 'Offline support', 'App Store & Play publishing', 'Usage analytics'],
      },
    ],
  },
  {
    id: 'seo',
    label: 'SEO & Growth',
    icon: ChartLineUp,
    tiers: [
      {
        name: 'SEO Audit',
        tagline: 'A deep technical and content audit with a clear action plan.',
        price: null,
        unit: 'custom quote',
        features: ['Full technical SEO audit', 'Core Web Vitals analysis', 'Keyword & competitor research', 'Prioritised action roadmap', 'Strategy call'],
      },
      {
        name: 'Monthly SEO',
        featured: true,
        badge: 'Compounding growth',
        tagline: 'Steady monthly work that pushes you to page one — and keeps you there.',
        price: null,
        unit: 'custom quote',
        features: ['Technical fixes & speed tuning', 'SEO articles every month', 'On-page & local SEO (Google Business)', 'Link building', 'Monthly ranking & traffic report', 'Dedicated SEO specialist'],
      },
      {
        name: 'Speed & Care',
        tagline: 'Hosting, security, backups and speed tuning so your site never sleeps.',
        price: null,
        unit: 'custom quote',
        features: ['Fast, secure hosting', 'SSL, firewall & updates', 'Daily backups', 'Uptime monitoring', 'Speed optimisation', 'Small changes every month'],
      },
    ],
  },
];

export const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'Projects start from $250 — for example a landing page or a basic POS — and a restaurant POS starts from $350. Web apps, SaaS platforms and bigger systems get a clear, fixed quote after a free discovery call, so you know the full price before we start.',
  },
  {
    q: 'How long does a project take?',
    a: 'A landing page or a POS setup usually takes days, not months. Bigger websites, web apps and SaaS platforms take a few weeks depending on scope — you get a clear timeline after our first call, and a live preview link while we build.',
  },
  {
    q: 'Do I own the code and the design?',
    a: 'Yes — 100%. When the project is done you own the source code, designs and content. We can host and maintain it for you, or hand everything to your team.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'The right tool for the job: React, Next.js, Node.js, Laravel and .NET for web and back-end, Electron and .NET for desktop and POS, Flutter for mobile, and modern cloud hosting.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project includes support after launch, plus training for POS systems. After that we can keep your product fast, secure and up to date with hosting, backups, monitoring and new features.',
  },
  {
    q: 'Can you improve my existing website or system?',
    a: 'Absolutely. We audit what you have, keep what works and rebuild what holds you back — usually with big gains in speed, SEO and conversions, without starting from zero.',
  },
];

export const budgets = ['$250 – $500', '$500 – $1k', '$1k – $3k', '$3k+', 'Not sure yet'];

export const formServices = ['Website', 'Web App', 'SaaS', 'SEO', 'Desktop App', 'POS System', 'Mobile App', 'E-commerce', 'UI/UX', 'Other'];

export const heroChips = [
  { icon: Lightning, label: 'Built for speed' },
  { icon: ShieldCheck, label: 'Secure by default' },
  { icon: TrendUp, label: 'Projects from $250' },
];
