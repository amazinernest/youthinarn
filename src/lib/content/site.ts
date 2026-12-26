export const SITE = {
  name: 'Youth in Agroecology and Restoration Network',
  shortName: 'YARN',
  legalName: 'Youth in Agroecology and Restoration Network (YARN)',
  url: (process.env.SITE_URL ?? 'https://youthinarn.org').replace(/\/$/, ''),
  description:
    'YARN is a network of young people and youth led groups across Africa and the Global South working for agroecology, food sovereignty and landscape restoration.',
};

/** Defaults for the values staff can change under Admin, Site settings. */
export const DEFAULT_SETTINGS = {
  phone: '+234 704 891 3490',
  phone2: '0810 156 7917',
  email: 'info@youthinarn.org',
  email2: 'youthinagronet@gmail.com',
  address: '1 Christopher Ola Avenue, Opp. Henry Tee Bus Stop, Ring Road, Ibadan, Oyo State, Nigeria',
  instagram: 'https://www.instagram.com/youthinagronet',
  linkedin: 'https://www.linkedin.com/company/youth-in-agroecology-and-restoration-network/',
  x: 'https://x.com/YouthinAgroNet',
  facebook: '',
  heroTitle: 'Agroecology for a livable future',
  heroIntro:
    'We are young farmers, researchers and organisers building food systems that feed people, heal the land and keep power in the hands of communities.',
  announcement: '',
  donateText:
    'Your gift trains young farmers, keeps indigenous seed banks running and carries community voices to policy makers. To give by bank transfer or to fund a programme, send us a message and our team will share the details.',
  statGroups: '20+',
  statCountries: '18',
  statYouth: '1,150',
  statPartners: '19',
} as const;
export type SettingKey = keyof typeof DEFAULT_SETTINGS;
export type Settings = Record<SettingKey, string>;

export const SETTING_FIELDS: { key: SettingKey; label: string; group: string; rows?: number; hint?: string }[] = [
  { key: 'heroTitle', label: 'Homepage headline', group: 'Homepage' },
  { key: 'heroIntro', label: 'Homepage intro', group: 'Homepage', rows: 3 },
  { key: 'announcement', label: 'Announcement bar', group: 'Homepage', hint: 'Short notice shown at the very top of every page. Leave empty to hide it.' },
  { key: 'statGroups', label: 'Figure: youth groups', group: 'Figures' },
  { key: 'statCountries', label: 'Figure: countries', group: 'Figures' },
  { key: 'statYouth', label: 'Figure: young people trained (target)', group: 'Figures' },
  { key: 'statPartners', label: 'Figure: partner organisations', group: 'Figures' },
  { key: 'phone', label: 'Main phone', group: 'Contact' },
  { key: 'phone2', label: 'Second phone', group: 'Contact' },
  { key: 'email', label: 'Main email', group: 'Contact' },
  { key: 'email2', label: 'Second email', group: 'Contact' },
  { key: 'address', label: 'Office address', group: 'Contact', rows: 2 },
  { key: 'instagram', label: 'Instagram link', group: 'Social media' },
  { key: 'linkedin', label: 'LinkedIn link', group: 'Social media' },
  { key: 'x', label: 'X (Twitter) link', group: 'Social media' },
  { key: 'facebook', label: 'Facebook link', group: 'Social media' },
  { key: 'donateText', label: 'Donation information', group: 'Support us', rows: 5, hint: 'Shown on the Get Involved page. Add bank details here if you want them public.' },
];

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, '').replace(/^0/, '+234')}`;

export const NAV: { label: string; href: string; children?: { label: string; href: string; note: string }[] }[] = [
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Who we are', href: '/about', note: 'Our story, vision and mission' },
      { label: 'What we do', href: '/what-we-do', note: 'Educating, connecting, elevating, supporting' },
      { label: 'Theory of change', href: '/about#theory-of-change', note: 'How our work leads to lasting change' },
      { label: 'Our team', href: '/team', note: 'The people behind the network' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Partners', href: '/partners' },
  {
    label: 'Resources',
    href: '/blog',
    children: [
      { label: 'Blog and news', href: '/blog', note: 'Opinions, open letters and updates' },
      { label: 'Publications', href: '/publications', note: 'Reports, manuals and policy briefs' },
      { label: 'Gallery', href: '/gallery', note: 'Photos from the field' },
    ],
  },
];

export const VISION =
  'A world where agrifood systems rest on agroecology, food sovereignty and sustainable land use that serve social and environmental justice.';
export const MISSION =
  'To mobilise need based, home grown action and policy reform on climate change, food insecurity and rural poverty.';
export const CHANGE =
  'Food and farming that work with landscape restoration, biodiversity and climate adaptation, while improving harvests and lifting rural families out of poverty.';

export const SDGS = [
  { n: '1', label: 'No poverty' },
  { n: '2', label: 'Zero hunger' },
  { n: '13', label: 'Climate action' },
  { n: '15', label: 'Life on land' },
];

/** Our pathway to impact. */
export const STRATEGIES = [
  {
    title: 'Training and capacity building',
    text: 'Hands on workshops in agroecology, organic farming, seed saving, soil and water care, agroforestry, leadership and advocacy.',
    image: '/images/photos/training.jpg',
  },
  {
    title: 'Local action projects',
    text: 'Community gardens, school model farms, urban plots and farmer cooperatives that turn learning into food on the table.',
    image: '/images/photos/local-action.jpg',
  },
  {
    title: 'Advocacy campaigns',
    text: 'Research, open letters and policy dialogue that push governments and lenders towards fair, ecological food systems.',
    image: '/images/photos/advocacy.jpg',
  },
  {
    title: 'Green jobs',
    text: 'Helping young people earn a living from compost, bio inputs, nurseries and ecological enterprise.',
    image: '/images/photos/green-jobs.jpg',
  },
  {
    title: 'Intergenerational dialogue',
    text: 'Bringing elders and young farmers together so indigenous knowledge is shared, respected and carried forward.',
    image: '/images/photos/dialogue.jpg',
  },
];

export const WHAT_WE_DO = [
  {
    title: 'Educating',
    text: 'We build the skills of farmers and young people in regenerative agriculture through field schools, bootcamps, model farms and a practical training manual written for local languages and contexts.',
    image: '/images/photos/educating.jpg',
  },
  {
    title: 'Connecting',
    text: 'We bring farmers, city officials, food researchers and seed organisations into the same room, so that solutions are shaped by the people who will live with them.',
    image: '/images/photos/connecting.jpg',
  },
  {
    title: 'Elevating',
    text: 'We put young people working for food sovereignty and ecological restoration across Africa in front of policy makers, media and funders.',
    image: '/images/photos/elevating.jpg',
  },
  {
    title: 'Supporting',
    text: 'We encourage sustainable farming with incentive based support for local farmers, from seed gifts and compost inputs to cooperative registration.',
    image: '/images/photos/supporting.jpg',
  },
];

export const THEORY_OF_CHANGE = [
  { title: 'Youth network', text: 'A strong global network of young people committed to agroecology, sharing knowledge and backing one another.' },
  { title: 'Awareness and advocacy', text: 'Wider recognition of agroecology and more young voices in food system and climate policy.' },
  { title: 'Capacity development', text: 'Young people with practical skills to apply agroecology on the farm and to argue for it in public.' },
  { title: 'Sustainable impact', text: 'Youth led projects that show agroecology can build resilient, fair food systems at scale.' },
];

export const MESSAGE_KINDS = {
  CONTACT: 'General message',
  VOLUNTEER: 'Volunteer',
  PARTNER: 'Partnership',
  DONATE: 'Donation or funding',
  NEWSLETTER: 'Newsletter signup',
} as const;
export type MessageKind = keyof typeof MESSAGE_KINDS;

export const FAQS = [
  { q: 'Who can join YARN?', a: 'Young people, youth led groups and community organisations working on food, farming, land or climate can join. Individuals can volunteer, and groups can apply to become network members through the Get involved page.' },
  { q: 'Where does YARN work?', a: 'Our office is in Ibadan, Oyo State, and our projects run across Nigeria. Through our member organisations the network reaches young people in 18 countries, mostly in Africa and the Asia Pacific.' },
  { q: 'How can I support your work?', a: 'You can volunteer, partner with us on a project, fund a programme, or simply share our work. Send us a message through the Get involved page and our team will reply with the next steps.' },
  { q: 'Can I volunteer if I am not a farmer?', a: 'Yes. We need help with research, communication, photography, events and community outreach as much as with farm work. Tell us what you are good at and we will find the right place for you.' },
  { q: 'How do I stay updated on your work?', a: 'Subscribe to our newsletter at the bottom of any page, read the blog, and follow YARN on Instagram, LinkedIn and X.' },
];
