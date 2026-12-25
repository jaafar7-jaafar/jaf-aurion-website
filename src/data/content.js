/**
 * JAF-AURION: site content. Everything editable lives here.
 *
 * Products, client work and figures are real: they come from the running software and from
 * Jaafar's own portfolio (web development/portfolio/public/data/portfolio.json).
 */
export const brand = { name: 'JAF-AURION' };

const COUNTRY_CODE = '961';
const LOCAL_NUMBER = '76122418';

export const contact = {
  email: 'jafaurion@gmail.com',
  phone: `+${COUNTRY_CODE} 76 122 418`,
  whatsapp: `https://wa.me/${COUNTRY_CODE}${LOCAL_NUMBER}`,
  instagram: 'https://instagram.com/jaf_aurion',
  instagramHandle: '@jaf_aurion',
};

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'questions', label: 'Questions' },
];

export const facts = [
  { value: '20+', label: 'production projects delivered in a single year' },
  { value: '3,000+', label: 'automated tests behind our own products' },
  { value: '2', label: 'products of our own, licensed to other businesses' },
  { value: '24h', label: 'or less until a person replies to you' },
];

export const pos = {
  title: 'AURION POS',
  lede: 'A shop till for Windows that never waits for the internet. It scans, sells, counts the stock and closes the day in dollars and Lebanese pounds, all in Arabic.',
  facts: [
    { value: '3', label: 'retail businesses hold a licence' },
    { value: '2,239', label: 'automated tests, plus a simulated year of sales' },
    { value: '0', label: 'internet connections needed to sell' },
  ],
};

export const kinora = {
  title: 'Kinora',
  lede: 'A physiotherapy clinic on one platform. Clients book a free slot from their phone. The therapist marks pain on a real anatomy map, writes the note, and shows each client how far they have come.',
  facts: [
    { value: '123', label: 'muscles and joints to tap, front and back' },
    { value: '4 taps', label: 'or fewer for a client to book' },
    { value: '5', label: 'calendar views with drag and drop' },
  ],
  credit: { text: 'Anatomy adapted from BodyParts3D, © The Database Center for Life Science, CC BY 4.0', url: 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html' },
};

export const clients = [
  {
    id: 'smartconnect',
    title: 'Smart Connect',
    kind: 'Online store',
    text: 'An electrical retailer that sold only over the counter now has a full storefront: catalogue, orders, coupons, reviews and checkout on WhatsApp.',
    url: 'https://smartconnectandelectrical.com',
    desk: { src: '/work/site-smartconnect.webp', w: 1600, h: 1067 },
    phones: [{ src: '/work/site-smartconnect-phone.webp', w: 600, h: 1298 }],
  },
  {
    id: 'coachylb',
    title: 'CoachyLB',
    kind: 'Fitness and diet platform',
    text: 'Coaches build workout and meal plans, clients follow them and track progress, and subscriptions are paid through Whish.',
    url: 'https://coachylb.com',
    desk: { src: '/work/site-coachylb.webp', w: 1600, h: 1000 },
    phones: [{ src: '/work/site-coachylb-phone.webp', w: 600, h: 1298 }],
  },
  {
    id: 'sheghelak',
    title: 'Sheghelak',
    kind: 'Learning platform',
    text: 'People learn to code by playing, in English and Lebanese Arabic, then find digital products, roadmaps and career tools in the same place.',
    phones: [
      { src: '/work/site-sheghelak-map.webp', w: 600, h: 1298 },
      { src: '/work/site-sheghelak-hub.webp', w: 600, h: 1298 },
      { src: '/work/site-sheghelak-code.webp', w: 600, h: 1298 },
    ],
  },
];

export const alsoBuilt = [
  { title: 'Multi-branch inventory and POS', text: 'Purchasing, warehouse transfers, debts, shifts and payroll for an electronics and solar retailer.' },
  { title: 'Restaurant POS', text: 'Live orders between waiters, the kitchen and the cashier, with split bills and daily reports.' },
];

/** seal: the shape of the service's rosette. Each ring is { r, m, w: { waves: height }, dir } (see lib/rosette.js) */
export const services = [
  { title: 'Websites', text: 'Company sites, landing pages and portfolios that load fast and turn visitors into customers.', tags: 'Corporate, landing pages, portfolios, CMS', seal: [{ r: 0.72, m: 18, w: { 6: 0.2, 12: 0.06 } }, { r: 0.36, m: 14, w: { 6: 0.14 } }] },
  { title: 'Web apps and SaaS', text: 'Portals, dashboards and subscription products with billing, roles and reports.', tags: 'SaaS, dashboards, billing, APIs', seal: [{ r: 0.7, m: 20, w: { 4: 0.06, 20: 0.2 } }, { r: 0.36, m: 14, w: { 4: 0.18 } }] },
  { title: 'POS systems', text: 'Fast tills for shops and restaurants: stock, staff, receipts and daily close, online or offline.', tags: 'Retail, restaurants, stock, receipts', seal: [{ r: 0.8, m: 12, w: { 30: 0.1, 6: 0.09 } }, { r: 0.46, m: 20, w: { 3: 0.24 } }] },
  { title: 'Online stores', text: 'Stores with a clear catalogue, coupons, payments or WhatsApp checkout, and stock that stays right.', tags: 'Catalogue, payments, orders', seal: [{ r: 0.66, m: 22, w: { 8: 0.22, 16: 0.1 } }, { r: 0.34, m: 10, w: { 8: 0.08, 16: 0.08 } }] },
  { title: 'Mobile apps', text: 'iPhone and Android apps from one codebase, with push notifications and offline support.', tags: 'iOS, Android, cross-platform', seal: [{ r: 0.7, m: 16, w: { 5: 0.12, 10: -0.16 } }, { r: 0.4, m: 16, w: { 10: 0.16 } }] },
  { title: 'Desktop software', text: 'Windows and macOS software for clinics, warehouses and offices that keeps working without internet.', tags: 'Windows, macOS, offline-first', seal: [{ r: 0.68, m: 24, w: { 4: 0.24, 12: -0.07 } }, { r: 0.34, m: 12, w: { 8: 0.13 } }] },
  { title: 'SEO and growth', text: 'Technical fixes, content and local search, so people who need you can find you.', tags: 'Technical SEO, local SEO, content', seal: [{ r: 0.74, m: 14, w: { 2: 0.08, 16: 0.15 } }, { r: 0.44, m: 18, w: { 2: 0.16, 16: 0.08 } }] },
  { title: 'Design and branding', text: 'Identities, design systems and product design with a finish people remember.', tags: 'Identity, design systems, prototypes', seal: [{ r: 0.6, m: 26, w: { 7: 0.27, 3: 0.12 } }, { r: 0.3, m: 10, w: { 7: 0.05, 3: 0.08 } }] },
  { title: 'AI and automation', text: 'Chatbots and workflows that take repeated work off your team.', tags: 'Chatbots, workflows, integrations', seal: [{ r: 0.7, m: 20, w: { 9: 0.12, 27: 0.15 } }, { r: 0.38, m: 16, w: { 9: 0.17 } }] },
  { title: 'Hosting and care', text: 'Secure hosting, backups, monitoring and updates after launch.', tags: 'Hosting, security, backups', seal: [{ r: 0.82, m: 12, w: { 40: 0.05, 20: 0.11 } }, { r: 0.5, m: 24, w: { 12: 0.2, 4: 0.05 } }] },
];

export const processSteps = [
  { title: 'Discover', time: 'Week 1', text: 'We learn your business and your customers, then agree on scope, structure and what success looks like.' },
  { title: 'Design', time: 'Weeks 2–3', text: 'You click through real screens and we refine them together until they feel right.' },
  { title: 'Build', time: 'Weeks 3–8', text: 'Tested code every week, with a live preview link so you can watch it grow.' },
  { title: 'Launch', time: 'Launch week', text: 'Speed, search setup, security and training, then a calm go-live.' },
  { title: 'Grow', time: 'Ongoing', text: 'Monitoring, improvements and new features for as long as you need us.' },
];

/** `price: null` prints a blank note: quoted after a free call. */
export const packageGroups = [
  {
    id: 'web',
    label: 'Websites',
    tiers: [
      { name: 'Landing page', price: '250', text: 'One page that presents your business and turns visitors into customers.', features: ['Custom one-page design', 'Fast on every phone', 'Scroll animation', 'Contact form and WhatsApp button', 'Basic on-page SEO', 'Free support after launch'] },
      { name: 'Business website', price: null, text: 'A complete website for a company that is ready to grow online.', features: ['Several custom pages', 'Edit your own content', 'Blog, galleries and lead forms', 'Technical SEO and analytics', 'English, Arabic and French'] },
      { name: 'Online store', price: null, text: 'Payments, stock and a checkout that sells.', features: ['Products and categories', 'Online payments and checkout', 'Stock and order management', 'Discounts and coupons', 'Customer accounts'] },
    ],
  },
  {
    id: 'pos',
    label: 'POS systems',
    tiers: [
      { name: 'Basic POS', price: '250', text: 'A reliable till for shops, cafés and small stores.', features: ['Touch sales screen', 'Products, categories and barcodes', 'Receipt printing and cash drawer', 'Daily sales reports', 'Works offline', 'Installation and training'] },
      { name: 'Restaurant POS', price: '350', text: 'Tables, kitchen orders and fast checkout.', features: ['Table map, takeaway and delivery', 'Kitchen order printing', 'Menu with modifiers and combos', 'Split bills and discounts', 'Staff accounts and shift reports', 'Works offline, installed with training'] },
      { name: 'Custom POS', price: null, text: 'Several branches, deeper inventory, or desktop software made for you.', features: ['Branches and cloud sync', 'Stock, suppliers and purchasing', 'Owner dashboard on web and phone', 'Hardware integrations', 'Custom reports and exports'] },
    ],
  },
  {
    id: 'apps',
    label: 'Apps and SaaS',
    tiers: [
      { name: 'Web app', price: null, text: 'Portals, dashboards and internal tools built around how you work.', features: ['Discovery and user flows', 'Admin panel and dashboards', 'Login, roles and permissions', 'APIs and integrations', 'Support after launch'] },
      { name: 'SaaS platform', price: null, text: 'A subscription product, ready to sign up and bill customers.', features: ['Separate space for each customer', 'Subscriptions and billing', 'Analytics and reports', 'Automated tests', 'Monitoring'] },
      { name: 'Mobile app', price: null, text: 'iPhone and Android from one codebase.', features: ['iOS and Android', 'Push notifications', 'Payments and maps', 'Offline support', 'Store publishing'] },
    ],
  },
  {
    id: 'seo',
    label: 'SEO and care',
    tiers: [
      { name: 'SEO audit', price: null, text: 'A full technical and content check with a clear plan.', features: ['Technical SEO audit', 'Page speed analysis', 'Keyword and competitor research', 'Action plan by priority', 'Strategy call'] },
      { name: 'Monthly SEO', price: null, text: 'Steady monthly work on how people find you.', features: ['Technical fixes and speed', 'New articles every month', 'On-page and Google Business work', 'Link building', 'Monthly ranking and traffic report'] },
      { name: 'Speed and care', price: null, text: 'We keep your site fast, safe and online.', features: ['Fast, secure hosting', 'SSL, firewall and updates', 'Daily backups', 'Uptime monitoring', 'Small changes every month'] },
    ],
  },
];

export const faqs = [
  { q: 'How much does a project cost?', a: 'Projects start at $250, for example a landing page or a basic POS. A restaurant POS starts at $350. Web apps, SaaS and larger systems get a fixed quote after a free call, so you know the full price before we start.' },
  { q: 'How long does it take?', a: 'A landing page or a POS setup usually takes days. Larger websites, web apps and SaaS platforms take a few weeks, depending on scope. You get a clear timeline after our first call and a live preview link while we build.' },
  { q: 'Do I own the code and the design?', a: 'Yes, all of it. When the project is done you own the source code, designs and content. We can host and maintain it for you, or hand everything to your team.' },
  { q: 'Which technologies do you use?', a: 'React, Next.js, Node.js, Laravel and .NET for web and back-end, .NET and Electron for desktop and POS, and Flutter for mobile.' },
  { q: 'What happens after launch?', a: 'Every project includes support after launch, and POS systems include training. After that we can look after hosting, backups, monitoring and new features.' },
  { q: 'Can you improve what I already have?', a: 'Yes. We check what you have, keep what works and rebuild what holds you back. You rarely need to start from zero.' },
];

export const formServices = ['Website', 'Web app or SaaS', 'POS system', 'Online store', 'Mobile app', 'Desktop software', 'SEO', 'Design', 'Something else'];
export const budgets = ['$250–500', '$500–1k', '$1k–3k', '$3k+', 'Not sure yet'];
