// Static fallback data used when the API is offline.
// Mirrors the seed payload so designs stay consistent in dev.

export const FALLBACK_HERO = {
  title: "The Islamabad Hustle: How Tech Startups Are Rewriting the Rules of the Capital.",
  slug: 'the-islamabad-hustle',
  coverImage:
    'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1600&q=80',
  readMinutes: 5,
  breaking: true,
};

export const FALLBACK_TRENDING = [
  {
    slug: 'elections-24-machinery',
    category: 'Politics',
    accent: 'green',
    title: "Elections '24: The Unseen Machinery Decoded.",
    ago: '2 hours ago',
    author: 'Ali Khan',
  },
  {
    slug: 'karachi-eat-guide',
    category: 'Culture',
    accent: 'yellow',
    title: 'Karachi Eat: The Ultimate Survival Guide for Foodies.',
    ago: '4 hours ago',
    author: 'Zara Ali',
  },
  {
    slug: 'psl-draft-analysis',
    category: 'Cricket',
    accent: 'red',
    title: 'PSL Draft Analysis: Who Won the War Room.',
    ago: '5 hours ago',
    author: 'Sports Desk',
  },
];

export const FALLBACK_DROP = [
  {
    slug: 'babar-azam-cover-drive',
    category: 'Sports',
    accent: 'green',
    title: "Babar Azam's Cover Drive: Poetry in Motion or Just Good Physics?",
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    views: '12.4k',
    readMinutes: 5,
  },
  {
    slug: 'freelance-boom-genz',
    category: 'Tech',
    accent: 'green',
    title: 'The Freelance Boom: How Gen Z is Ditching the 9-to-5.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    readMinutes: 8,
  },
  {
    slug: 'parliament-amendment-bill',
    category: 'Politics',
    accent: 'green',
    title: 'Parliamentary Circus: Breaking Down the Latest Amendment Bill.',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80',
    readMinutes: 12,
  },
];

export const FALLBACK_ARTICLE = {
  slug: 'dark-mode-rewired',
  title: 'The Architecture of Urgency: How Dark Mode Rewired Our Digital Brains',
  category: 'technology',
  categoryLabel: 'Technology',
  trending: true,
  author: 'Zainab Khan',
  publishedAtLabel: 'Oct 24, 2024',
  readMinutes: 5,
  views: '12.4K',
  coverImage:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80',
  caption: 'Image: A representation of the hyper-connected modern workspace. (Credit: Studio Mittified)',
  summary:
    "Dark mode is no longer just an aesthetic choice; it's a structural necessity for modern digital consumption. This shift reflects a deeper psychological need to reduce cognitive load while navigating hyper-kinetic social spaces. The contrast of deep blacks and stark accents creates a 'tunnel vision' effect, prioritizing scannability and focused engagement over relaxed browsing.",
  body: [
    "The internet has fundamentally changed how we process visual information. In an era defined by endless scrolling and aggressive notification badges, the traditional white canvas of the early web feels increasingly like staring into a lightbulb. Enter the dark mode paradigm — a design philosophy that promises respite but delivers something entirely different: focus.",
    "We often mistake the shift to dark backgrounds as a purely ergonomic decision aimed at reducing eye strain during late-night doomscrolling. However, when we examine the structural integrity of platforms built on high-contrast, distressed UI patterns, a different narrative emerges.",
  ],
  quote: {
    text: "It's not about saving your eyes. It's about trapping your attention. Dark UI removes peripheral distractions, turning every vibrant element into an unignorable flare in the night.",
    cite: 'DR. ARIS THORNE, HCI RESEARCHER',
  },
  bodyAfter: [
    "When we look at platforms engineered for the 'Pakistani energy' — that unique blend of street-level raw discourse and high-polish execution — the dark theme serves as the perfect canvas. It allows typography to act as architecture. Large, brutalist headers anchor the eye, while neon green or urgent red accents dictate the user journey with unyielding authority.",
  ],
  videoPoster: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=70',
  tags: ['#DarkMode', '#UXDesign', '#DigitalCulture', '#HCI'],
  trendingNow: [
    { num: '01', title: 'The Death of the Chronological Feed: Why Algorithms Won', meta: '2 hours ago • Tech' },
    { num: '02', title: "Karachi's Underground Esports Scene Explodes", meta: '5 hours ago • Gaming' },
    { num: '03', title: 'Gen-Z Financial Literacy: Crypto, Chaos, and Control', meta: '1 day ago • Finance' },
  ],
};

export const FALLBACK_CATEGORY = {
  slug: 'celebrities',
  name: 'CELEBRITIES',
  description:
    'The unfiltered pulse of pop culture. High-stakes drama, exclusive reveals, and the raw truth behind the headlines.',
  feature: {
    breaking: true,
    category: 'Music',
    ago: '2h ago',
    title: 'The Unseen Fallout: Backstage Chaos at the Global Tour',
    excerpt:
      'Exclusive sources reveal what really happened behind the curtain when the lights went down, exposing cracks in the…',
    author: 'By Sarah Jenkins',
    readMinutes: 5,
    image: 'https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?auto=format&fit=crop&w=1200&q=80',
  },
  cards: [
    {
      slug: 'director-steps-down',
      tag: 'FILM',
      ago: '4h ago',
      title: 'Director Steps Down Amid Rising Controversy',
      excerpt: 'The highly anticipated sequel hits a major roadblock as key creative forces clash…',
      image: 'https://images.unsplash.com/photo-1517702145080-e4b4f5e3a4f0?auto=format&fit=crop&w=1200&q=80',
    },
    {
      slug: 'streetwear-takeover',
      tag: 'FASHION',
      ago: '6h ago',
      title: "Streetwear's Hostile Takeover of High Fashion",
      excerpt: 'How underground aesthetics forced luxury houses to completely rewrite their…',
      image: 'https://images.unsplash.com/photo-1520975922325-24baf2a0a8b9?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  popular: [
    { num: '01', title: 'The Met Gala Blackout: Who Was Actually Invited?', meta: '1.2M Views' },
    { num: '02', title: "Reality TV Star's Empire Faces Brutal Restructuring", meta: '890K Views' },
    { num: '03', title: "Tech Billionaire's Secret Hollywood Syndicate Exposed", meta: '750K Views' },
  ],
};

export const FALLBACK_ADMIN_OVERVIEW = {
  kpis: {
    dailyViews: '142.5K',
    deltaVsYesterday: '+12.4%',
    newPosts: 24,
    scheduled: 12,
    syncStatus: 'Active',
    lastSync: 'Last sync 5m ago',
  },
  igSync: [
    { id: '#IG-8892', status: 'Draft', action: 'Expand' },
    { id: '#IG-8891', status: 'Published', action: 'View' },
  ],
  recent: [
    { id: 'a1', title: 'The Future of Digital D…', category: 'Tech' },
    { id: 'a2', title: 'Market Trends Q3: Wh…', category: 'Economy' },
    { id: 'a3', title: 'Street Food Chronicle…', category: 'Culture' },
  ],
};

export const FALLBACK_CM = [
  {
    id: 'a-100',
    title: 'The Geopolitics of Tech: Navigating the New Digital…',
    author: 'Zainab Ali',
    status: 'published',
    category: 'Technology',
    dateLabel: 'Oct 24, 2023',
    thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'a-101',
    title: 'Economic Reforms: A Critical Look at the Latest Budget…',
    author: 'Hassan Raza',
    status: 'draft',
    category: 'Politics',
    dateLabel: 'Oct 26, 2023 (Last Edit)',
    thumb: '',
  },
  {
    id: 'a-102',
    title: 'The Resurgence of Brutalist Architecture in Modern Web…',
    author: 'Sara Ahmed',
    status: 'scheduled',
    category: 'Culture',
    dateLabel: 'Nov 01, 2023',
    thumb: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=200&q=80',
  },
];

export const FALLBACK_EDITOR = {
  title: 'The Future of Pakistani Street Culture',
  body: `The streets of Karachi and Lahore are experiencing a massive shift in how youth express themselves. It's no longer just about mimicking global trends; there's a unique fusion of local heritage and hyper-modern digital aesthetics.\n\nWe're seeing distressed fabrics mixed with neon accents, a visual language that screams urgency while remaining deeply rooted in cultural history…`,
  status: 'draft',
  schedule: '05/20/2024, 10:00 AM',
  categories: ['Culture'],
  suggestions: ['Fashion', 'Opinion'],
  seo: {
    title: 'The Future of Pakistani Street Cult…',
    url: 'mittified.com/culture/future-street-culture',
    desc: 'Exploring the shift in how youth express themselves, merging local heritage with…',
  },
};
