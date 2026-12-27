export const SITE = {
  name: 'Youth in Agroecology and Restoration Network',
  shortName: 'YARN',
  legalName: 'Youth in Agroecology and Restoration Network (YARN)',
  url: (process.env.SITE_URL ?? 'https://youthinarn.org').replace(/\/$/, ''),
  description:
    'YARN is a network of youth and youth-led civil society groups, farmers, scientists, and activists from the Global South.',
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
  heroTitle: 'Agroecology for a Livable Future',
  heroIntro: 'Securing the future of food and agriculture through agroecology principles.',
  announcement: '',
  donateText: 'Together, we can build resilient communities, strengthen sustainable food systems, and create a healthier future for people and the planet.',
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

export const NAV: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About', href: '/about' },
      { label: 'What We Do', href: '/what-we-do' },
      { label: 'Theory of Change', href: '/about#theory-of-change' },
      { label: 'Team', href: '/team' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'YARN Partners', href: '/partners' },
  {
    label: 'Resources',
    href: '/blog',
    children: [
      { label: 'Blog', href: '/blog' },
      { label: 'Publications', href: '/publications' },
      { label: 'Gallery', href: '/gallery' },
    ],
  },
];

export const VISION =
  'Our vision is a world with an agrifood systems based on agroecology, food sovereignty, and sustainable land use that bolsters social and environmental justice.';
export const MISSION =
  'We are set out to mobilize actions and policy reform that are need-based and home-grown, to the trio challenges of climate change, food insecurity, and rural poverty. Our coalition provides a platform for individuals and youth-led civil society groups to co-create efforts that prioritizes agroecology and regenerative best practices for food systems transformation and community resilience.';
export const CHANGE =
  'To ensure that food and farming systems is sustainably aligned with the landscape restoration, biodiversity conservation, and adaptation agenda, while ensuring wholesome food production and alleviating rural poverty, aligned with sustainable development goals 1, 2, 13, and 15.';

export const SDGS = [
  { n: '1', label: 'No poverty' },
  { n: '2', label: 'Zero hunger' },
  { n: '13', label: 'Climate action' },
  { n: '15', label: 'Life on land' },
];

/** Our Pathway to Impact, worded as on the old About page. */
export const STRATEGIES = [
  {
    title: 'Training and Capacity-Building Workshops',
    text: 'Organise in-person and online workshops on agroecological practices, leadership, advocacy, and policy engagement for smallholders. This includes training on organic farming, seed harvesting and conservation, soil health and water management, agroforestry, and sustainable food systems.',
    image: '/images/photos/training.jpg',
  },
  {
    title: 'Local Action Projects',
    text: 'Support youth-led initiatives on the ground, such as community gardens, urban agriculture projects, and sustainable farming cooperatives. These projects will serve as demonstration and model farms for learning and others.',
    image: '/images/photos/local-action.jpg',
  },
  {
    title: 'Advocacy Campaigns',
    text: 'Engage in local and global advocacy campaigns to promote the integration of agroecology into national policies, climate action plans, and international agreements like the United Nations Sustainable Development Goals (SDGs).',
    image: '/images/photos/advocacy.jpg',
  },
  {
    title: 'Green Jobs',
    text: 'Provide training, tools, and resources to equip young leaders with the knowledge and skills needed to implement and scale agroecological practices in their communities.',
    image: '/images/photos/green-jobs.jpg',
  },
  {
    title: 'Intergenerational dialogue',
    text: 'Facilitate a multi-stakeholder and intergenerational dialogue platform on how social inclusion perspectives are prioritized in land, soil, and water management strategies and discuss challenges faced.',
    image: '/images/photos/dialogue.jpg',
  },
];

/** What We Do page, worded as on the old site. */
export const WHAT_WE_DO = [
  { title: 'Educating', text: 'We believe that education and capacity building can influence the willingness of people to become agents of change. YARN facilitates the transfer of knowledge and best practices on regenerative agriculture to local farmers.', image: '/images/photos/educating.jpg' },
  { title: 'Connecting', text: 'We are providing a platform that brings together farmers, city representatives, food researchers, and seed organizations to strengthen trust and reawaken the culture of working together and building lasting relationships.', image: '/images/photos/connecting.jpg' },
  { title: 'Elevating', text: 'We showcase stories of young people that are working to ensure food sovereignty and ecological restoration across Africa to show that the engagement of young people in the changemaking space can meaningfully be beyond activism.', image: '/images/photos/elevating.jpg' },
  { title: 'Supporting', text: 'In our committed effort to enhance the adoption of sustainable farming practices among farmers, we provide support and organize incentive -based programmes for local farmers.', image: '/images/photos/supporting.jpg' },
];

/** Theory of Change: what we are set to achieve, as on the old site. */
export const THEORY_OF_CHANGE = [
  { title: 'Youth Network shaped by the collective voices of frontline communities', text: 'A well-established global network of youth committed to agroecology, facilitating knowledge sharing, collaboration, and mutual support.' },
  { title: 'Increased Awareness and Advocacy Impact', text: 'Increased recognition of the importance of agroecology in addressing global challenges and greater youth participation in policy discussions related to food systems, climate change, and sustainability.' },
  { title: 'Capacity Development', text: 'A new generation of empowered youth with practical skills and knowledge to implement agroecology in their communities and advocate for sustainable food systems at various levels.' },
  { title: 'Sustainable Impact', text: 'Youth-led initiatives that demonstrate the potential of agroecology in building resilient, sustainable, and equitable food systems, and the invaluable role of young people in leading the way to ensuring sustainable progress on food sovereignty and securing the future of food.' },
];

/** Old site text used on the About and Theory of Change pages. */
export const OLD = {
  welcome: 'Welcome To Youth in Agroecology and Restoration Network',
  whoWeAre: 'YARN is a network of youth and youth-led civil society groups, farmers, scientists, and activists from the Global South. Our collective focus is on harnessing the principles of agroecology and best practices to champion the right to healthy food, restore soil health, and align agrifood systems with the landscape restoration, biodiversity conservation, and climate adaptation agenda, and the global sustainable development goals. Its members engage with a spectrum of critical food-related issues, spanning nutrition, inequality and social justice, environmental justice, resilience, and livelihoods, aligned with global agreements and processes. YARN has a network of over 20 youth groups across 18 countries, mostly in Africa and the Asia-Pacific.',
  strategiesHome: 'We drive meaningful change through practical, inclusive, and community-led strategies that empower young people, strengthen local food systems, and promote sustainable agriculture. Our approach combines capacity building, grassroots action, advocacy, green job creation, and intergenerational collaboration to build resilient communities and a healthier planet.',
  strategiesAbout: 'Our organization partners with local farmers and indigenous communities to confront the issues of food sovereignty, preserve native seeds, and mobilize significant initiatives and policy changes.',
  success: 'Our success speaks to how we use this Network as an opportunity to form and strengthen relationships, make visible the voices of smallholder farmers, particularly youth and women farmers, and amplify diversity of authentic narratives on food-climate-nature to inform need-based policies and interventions in national, regional, and global processes.',
  getInvolved: 'Together, we can build resilient communities, strengthen sustainable food systems, and create a healthier future for people and the planet.',
  publications: 'Explore research, policy analysis, practical guides and perspectives supporting agroecology, food sovereignty and a just transition toward sustainable food systems.',
};

export const MESSAGE_KINDS = {
  CONTACT: 'General message',
  VOLUNTEER: 'Volunteer',
  PARTNER: 'Partnership',
  DONATE: 'Donation or funding',
  NEWSLETTER: 'Newsletter signup',
} as const;
export type MessageKind = keyof typeof MESSAGE_KINDS;
