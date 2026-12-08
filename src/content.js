/**
 * Every word, link and repeatable block lives here.
 * Start with `site`, then work down the file. Most edits never touch App.jsx.
 */

export const site = {
  name: 'Mohammed Sabri S',
  brand: 'Sabri.dev',
  role: 'Freelance web designer & developer',
  location: 'Chennai, Tamil Nadu',
  shortLocation: 'Chennai, IN',
  availability: 'Open for new projects',
  phoneDisplay: '+91 94440 48660',
  phoneRaw: '919444048660',

  // WhatsApp: edit the prefilled message after `?text=` if you like.
  whatsappHref:
    'https://wa.me/919444048660?text=Hi%20Mohammed%2C%20I%27d%20like%20to%20talk%20about%20a%20website%20for%20my%20business.',

  email: 'sabrisyed3333@gmail.com',
  emailHref: 'mailto:sabrisyed3333@gmail.com',

  // Optional: drop a portrait into public/profile.jpg. A designed monogram is shown until then.
  profileImage: 'profile.jpg',

  tagline:
    'I build websites — and the software behind them — that get local businesses found, called, and booked.',
  intro:
    'Five years, thirty-plus sites, and one belief: a local business deserves a website as considered as the place itself.',

  hero: {
    eyebrow: 'Freelance web designer & developer',
    titleLead: 'Built properly.',
    titleAccent: 'Shipped live.',
    note:
      'Design, build and launch handled by one person. Websites, custom software and Android apps — from the first call to a live URL.',
  },

  timeZone: 'Asia/Kolkata',
}

export const stats = [
  { value: '5+', label: 'Years in practice' },
  { value: '30+', label: 'Sites shipped' },
  { value: '4.9', suffix: '★', label: 'Average client rating' },
]

export const navLinks = [
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Playground', href: '#playground', id: 'playground' },
  { label: 'Process', href: '#process', id: 'process' },
]

export const about = {
  number: '01',
  label: 'About',
  heading: {
    lead: 'One person.',
    accent: 'Zero handoffs.',
  },
  intro:
    "I'm Mohammed Sabri — an independent web designer and developer in Chennai. For five years I've helped businesses replace websites that simply exist with ones that do a job — and built the billing tools, CRMs and apps that run behind the counter.",
  body:
    'You deal with me from the first call to launch day. I ask the questions, design the thing, write the code and stay reachable when something needs changing. No account managers. No hand-offs. No mystery. And if the job needs a dashboard, an invoice system or an Android app rather than another page, that is still me.',
  points: [
    'One point of contact — the person doing the work.',
    'Design and development from the same desk.',
    'Built for real customers on real phones.',
  ],
  meta: [
    { label: 'Based in', value: 'Chennai, Tamil Nadu' },
    { label: 'Working with', value: 'Local businesses and independent brands across India' },
    { label: 'Also builds', value: 'Billing software, CRMs, inventory tools and Android apps' },
    { label: 'Best for', value: 'Owners who want the work done properly, once' },
  ],
  note:
    "You'll always speak to the person doing the work — before, during and after launch.",
  manifesto:
    'A website should feel like the business at its best — clear, confident and easy to use.',
}

export const servicesIntro = {
  number: '02',
  label: 'Services',
  heading: {
    lead: 'Six ways',
    accent: 'I can help.',
  },
  intro:
    'No packages invented to sound bigger than the work. The things local businesses actually ask me for — plus the software most web designers hand off to someone else.',
  note:
    'Websites usually run two to four weeks. Software and apps are scoped separately, with a fixed quote before anything starts.',
}

export const services = [
  {
    number: '01',
    title: 'Business websites',
    description:
      'A clear, quick, considered online home that turns a search into a call, a booking or a walk-in.',
    tags: ['Strategy', 'Design', 'Build'],
  },
  {
    number: '02',
    title: 'E-commerce',
    description:
      'A focused storefront that makes browsing, paying and coming back feel completely effortless.',
    tags: ['Shopify or custom', 'UPI & cards', 'Order flow'],
  },
  {
    number: '03',
    title: 'Custom software',
    description:
      'Billing, inventory, quotations and CRM tools built around the way your business already runs — with logins, roles, reports and GST-ready invoices.',
    tags: ['Billing & stock', 'CRM', 'Dashboards'],
  },
  {
    number: '04',
    title: 'Android apps',
    description:
      'An app your staff actually use — job cards, attendance, delivery updates or field photos that keep working when the signal drops.',
    tags: ['APK delivery', 'Offline-first', 'Play Store or direct'],
  },
  {
    number: '05',
    title: 'Redesign & SEO',
    description:
      'A sharper face, plus the quiet technical groundwork that helps nearby customers find you.',
    tags: ['Speed', 'On-page SEO', 'Local search'],
  },
  {
    number: '06',
    title: 'Landing pages',
    description:
      'One page with one job: turn a launch, offer or campaign into a measurable enquiry.',
    tags: ['Campaign-ready', 'Mobile-first', 'Lead capture'],
  },
]

export const work = {
  number: '03',
  label: 'Selected work',
  heading: {
    lead: 'The proof',
    accent: 'is live.',
  },
  intro:
    "Two of the 30+ sites I've shipped since 2021 — both live, both public. Open them and judge for yourself.",
  note:
    'These links open independently owned websites in a new tab. They are shared as selected contributions; scope varies by project. More detail is available on request.',
  cta: 'Ask for the full story',
  ledger: {
    label: 'Also shipped',
    note:
      'Thirty-plus launches since 2021. Not every client wants to be named, so this is the shape of the rest.',
    items: [
      { sector: 'Retail & boutiques', detail: 'Catalogues, WhatsApp orders, store details' },
      { sector: 'Clinics & health', detail: 'Services, doctors, appointment enquiries' },
      { sector: 'Cafés & restaurants', detail: 'Menus, location, direct orders' },
      { sector: 'Manufacturing & trade', detail: 'Product ranges, spec sheets, enquiries' },
      { sector: 'Billing & inventory', detail: 'Invoicing, stock and daily reports' },
      { sector: 'CRM, apps & APKs', detail: 'Leads, job cards, field teams' },
    ],
  },
  projects: [
    {
      index: '01',
      domain: 'profitmix.in',
      url: 'https://profitmix.in/',
      image: 'work/profitmix.jpg',
      sector: 'Sustainable protein · Biotech',
      description:
        'A stark, science-forward presence for a protein technology company — clear hierarchy, quiet movement and a serious tone.',
      label: 'Live site · External',
      mark: 'P',
    },
    {
      index: '02',
      domain: 'aruvimedicalsystem.in',
      url: 'https://aruvimedicalsystem.in/',
      image: 'work/aruvimedicalsystem.jpg',
      sector: 'Medical equipment · Healthcare',
      description:
        'A broad equipment catalogue made easier to scan, understand and enquire about — direct, useful and built around the products.',
      label: 'Live site · External',
      mark: 'A',
    },
  ],
}

export const playgroundIntro = {
  number: '04',
  label: 'Playground',
  heading: {
    lead: 'Your site,',
    accent: 'in a minute.',
  },
  intro:
    "Type your brand, pick a look and watch a homepage take shape. Happy with the direction? Send the preview straight to my WhatsApp.",
}

/**
 * The playground is a concept tool, not a full site builder.
 * Add a category or an accent here and the editor updates automatically.
 */
export const playground = {
  defaults: {
    brand: 'Kumar Textiles',
    tagline: 'Soft cotton sarees, woven in Kanchipuram.',
    category: 'shop',
    accent: 'forest',
  },
  categories: [
    {
      id: 'shop',
      label: 'Shop',
      kicker: 'INDEPENDENT STORE · CHENNAI',
      cta: 'Browse the shop',
      nav: ['Shop', 'Our story', 'Visit'],
      note: 'Open today · 10am–8pm',
      items: [
        { title: 'New arrivals', body: 'Fresh stock, added weekly.' },
        { title: 'Everyday favourites', body: 'The pieces people come back for.' },
        { title: 'Gifting', body: 'Something thoughtful, wrapped.' },
      ],
    },
    {
      id: 'cafe',
      label: 'Café',
      kicker: 'KITCHEN & CAFE · CHENNAI',
      cta: 'See the menu',
      nav: ['Menu', 'Our place', 'Visit'],
      note: 'Open today · 8am–10pm',
      items: [
        { title: 'All-day breakfast', body: 'Slow mornings, properly fed.' },
        { title: 'Kitchen favourites', body: 'The dishes regulars order.' },
        { title: 'Coffee & cake', body: 'A good reason to stay longer.' },
      ],
    },
    {
      id: 'clinic',
      label: 'Clinic',
      kicker: 'HEALTHCARE · CHENNAI',
      cta: 'Book a visit',
      nav: ['Services', 'About', 'Book'],
      note: 'Same-day slots · Chennai',
      items: [
        { title: 'Consultation', body: 'Unhurried, clear appointments.' },
        { title: 'Diagnostics', body: 'Tests under one roof.' },
        { title: 'Follow-up', body: 'Care that stays in touch.' },
      ],
    },
    {
      id: 'studio',
      label: 'Studio',
      kicker: 'CREATIVE STUDIO · CHENNAI',
      cta: 'View the work',
      nav: ['Work', 'About', 'Contact'],
      note: 'Taking projects for 2026',
      items: [
        { title: 'Brand identity', body: 'A look that holds together.' },
        { title: 'Websites', body: 'Built to be used, not just seen.' },
        { title: 'Content', body: 'Words and visuals with a point.' },
      ],
    },
    {
      id: 'services',
      label: 'Services',
      kicker: 'LOCAL SERVICE · CHENNAI',
      cta: 'Get a quote',
      nav: ['Services', 'Areas', 'Contact'],
      note: 'Serving Chennai · Mon–Sat',
      items: [
        { title: 'Repairs', body: 'Quick, tidy and reliable.' },
        { title: 'Installation', body: 'Done right the first time.' },
        { title: 'Maintenance', body: 'Keep everything working.' },
      ],
    },
  ],
  accents: [
    { id: 'forest', label: 'Forest', value: '#0b7a54', soft: '#dff5ea' },
    { id: 'amber', label: 'Amber', value: '#b45309', soft: '#fbebd2' },
    { id: 'blue', label: 'Blue', value: '#1d4ed8', soft: '#e1e9ff' },
    { id: 'rose', label: 'Rose', value: '#be123c', soft: '#ffe1e8' },
    { id: 'plum', label: 'Plum', value: '#6d28d9', soft: '#ece5ff' },
  ],
}

export const processIntro = {
  number: '05',
  label: 'Process',
  heading: {
    lead: 'Clear from',
    accent: 'the first call.',
  },
  intro:
    "You'll always know what's happening, what's next, and what I need from you. No silence, no surprises.",
}

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'A short call and a clear brief. We talk about the business, the customer, and what the website has to do.',
    detail: '30–45 minutes',
  },
  {
    number: '02',
    title: 'Direction',
    description:
      'You see real design early — type, colour, layout, motion. We refine the thinking before the build.',
    detail: '1–2 rounds',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Hand-built, fast and responsive. Every page is tested on the phones and browsers your customers actually use.',
    detail: '7–12 days',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'We check the details, connect the domain and analytics, then go live. I stay close for the first few weeks.',
    detail: 'Launch + support',
  },
]

export const designLab = {
  label: 'The direction room',
  heading: 'One brief. Three first impressions.',
  description:
    'Change the direction, then try a palette. Same words, completely different personality — the kind of decision we make together before a line of code.',
  concept: 'Lumen — a fictional independent lighting studio',
  directions: [
    {
      id: 'monolith',
      label: 'Monolith',
      kicker: 'LIGHTING, OBJECTS & SPACE — CHENNAI',
      heading: 'Light,\nmade quiet.',
      body: 'A considered collection of lighting for rooms that ask for less, not more.',
      cta: 'Explore the collection',
    },
    {
      id: 'studio',
      label: 'Studio',
      kicker: 'A LIGHTING PRACTICE — CHENNAI',
      heading: 'A softer\nkind of light.',
      body: 'Hand-finished pieces and calm, unhurried spaces. Made slowly, for the way you live.',
      cta: 'Enter the studio',
    },
    {
      id: 'signal',
      label: 'Signal',
      kicker: 'MODERN LIGHTING / MADE IN INDIA',
      heading: 'Turn it\nall the way up.',
      body: 'Sculptural light with a point of view. Designed to be noticed from across the room.',
      cta: 'See what is new',
    },
  ],
  palettes: [
    {
      id: 'porcelain',
      label: 'Porcelain',
      bg: '#faf9f5',
      fg: '#101512',
      accent: '#0e9f6e',
    },
    {
      id: 'graphite',
      label: 'Graphite',
      bg: '#101512',
      fg: '#f2f5f3',
      accent: '#34d399',
    },
    {
      id: 'forest',
      label: 'Forest',
      bg: '#0e5c43',
      fg: '#f0fdf4',
      accent: '#d1fae5',
    },
  ],
}

export const testimonialsIntro = {
  number: '06',
  label: 'Kind words',
  heading: {
    lead: 'What stays',
    accent: 'after launch.',
  },
  intro:
    "A website is only finished when it starts doing something for the business behind it. Here's how that has looked.",
}

/* Sample testimonials, anonymised. Replace with approved quotes before launch. */
export const testimonials = [
  {
    quote:
      'I was expecting a long, painful process. Mohammed made it feel simple. He asked the right questions, showed us the design early, and the finished site looks like us — not a template. Enquiries come in every week now.',
    role: 'Salon owner',
    place: 'Anna Nagar, Chennai',
    rating: 5,
  },
  {
    quote:
      "Our old site was practically invisible on Google. Within a couple of months, people were finding us for the right searches and actually booking. He's easy to deal with too — no jargon, no chasing.",
    role: 'Restaurant owner',
    place: 'Besant Nagar, Chennai',
    rating: 5,
  },
]

export const contact = {
  number: '07',
  label: 'Contact',
  heading: {
    lead: "Let's build",
    accent: 'something that works.',
  },
  description:
    "A new site, a rescue mission, or a page that finally pulls its weight. Tell me what you're building — I'll reply with a clear plan, a realistic timeline and a straightforward quote.",
  replyNote: 'Usually replies in minutes',
  footnote: 'No forms. No funnels. Just a direct conversation.',
  hours: 'Monday to Saturday · 9am–7pm IST',
  coordinates: '13.0827° N, 80.2707° E',
}

export const footer = {
  note: 'Independent web design & development, from Chennai to wherever you are.',
  credit: 'Designed and built in Chennai.',
}
