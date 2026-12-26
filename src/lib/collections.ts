/**
 * Content types managed in the admin. Each one gets a list page, an edit form,
 * and save and delete actions from this single definition.
 */
export type FieldDef = {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'checkbox' | 'image' | 'file' | 'date' | 'url';
  required?: boolean;
  options?: readonly string[];
  hint?: string;
  rows?: number;
  max?: number;
  wide?: boolean;
  defaultValue?: string | number | boolean;
};

export type CollectionDef = {
  key: CollectionKey;
  label: string;
  singular: string;
  intro: string;
  fields: FieldDef[];
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  badgeField?: string;
  slugFrom?: string;
  /** Public pages to refresh after a change. */
  paths: string[];
  publicPath?: (row: Record<string, unknown>) => string;
  ordered: boolean;
};

const order: FieldDef[] = [
  { name: 'sortOrder', label: 'Display order', type: 'number', hint: 'Lower numbers show first.', defaultValue: 50 },
  { name: 'visible', label: 'Show on the website', type: 'checkbox', defaultValue: true },
];

const bodyHint = 'Leave a blank line between paragraphs. Start a line with ## for a subheading, or > for a quote.';

export const COLLECTIONS = {
  posts: {
    key: 'posts',
    label: 'Blog and news',
    singular: 'post',
    intro: 'Articles, opinions, open letters and news shown on /blog and the homepage.',
    titleField: 'title',
    subtitleField: 'category',
    imageField: 'coverImage',
    badgeField: 'status',
    slugFrom: 'title',
    ordered: false,
    paths: ['/', '/blog'],
    publicPath: (r) => `/blog/${r.slug}`,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, max: 200, wide: true },
      { name: 'slug', label: 'Web address (slug)', type: 'text', max: 90, hint: 'Leave empty to create it from the title.' },
      { name: 'category', label: 'Category', type: 'select', options: ['Opinion', 'News', 'Open letter', 'Event', 'Media', 'Story'], required: true },
      { name: 'authorName', label: 'Author', type: 'text', required: true, max: 160 },
      { name: 'excerpt', label: 'Short summary', type: 'textarea', rows: 3, required: true, max: 400, wide: true, hint: 'One or two sentences shown on cards and in search results.' },
      { name: 'body', label: 'Article', type: 'textarea', rows: 18, required: true, max: 60000, wide: true, hint: bodyHint },
      { name: 'externalUrl', label: 'Original link (optional)', type: 'url', hint: 'If this piece was first published elsewhere, paste the link here.' },
      { name: 'coverImage', label: 'Cover photo', type: 'image' },
      { name: 'coverAlt', label: 'Describe the cover photo', type: 'text', max: 200, hint: 'Helps blind readers and search engines.' },
      { name: 'status', label: 'Status', type: 'select', options: ['DRAFT', 'PUBLISHED'], defaultValue: 'DRAFT' },
      { name: 'publishedAt', label: 'Publish date', type: 'date', hint: 'Leave empty to use today when publishing.' },
    ],
  },
  projects: {
    key: 'projects',
    label: 'Projects',
    singular: 'project',
    intro: 'Current and past projects shown on /projects and the homepage.',
    titleField: 'title',
    subtitleField: 'location',
    imageField: 'coverImage',
    badgeField: 'stage',
    slugFrom: 'title',
    ordered: true,
    paths: ['/', '/projects'],
    publicPath: (r) => `/projects/${r.slug}`,
    fields: [
      { name: 'title', label: 'Project name', type: 'text', required: true, max: 200, wide: true },
      { name: 'slug', label: 'Web address (slug)', type: 'text', max: 90, hint: 'Leave empty to create it from the name.' },
      { name: 'stage', label: 'Stage', type: 'select', options: ['Current', 'Past'], defaultValue: 'Current' },
      { name: 'tagline', label: 'Tagline', type: 'text', max: 200, wide: true },
      { name: 'summary', label: 'Short summary', type: 'textarea', rows: 3, required: true, max: 600, wide: true },
      { name: 'body', label: 'Full description', type: 'textarea', rows: 16, required: true, max: 40000, wide: true, hint: bodyHint },
      { name: 'location', label: 'Where', type: 'text', max: 200 },
      { name: 'period', label: 'When', type: 'text', max: 120, hint: 'For example: 2025 to 2027' },
      { name: 'partners', label: 'Partners and funders', type: 'text', max: 300 },
      { name: 'highlight', label: 'Headline figure', type: 'text', max: 120, hint: 'For example: 1,150 young people trained' },
      { name: 'coverImage', label: 'Cover photo', type: 'image' },
      ...order,
    ],
  },
  team: {
    key: 'team',
    label: 'Team',
    singular: 'team member',
    intro: 'Profiles shown on /team and the About page.',
    titleField: 'name',
    subtitleField: 'role',
    imageField: 'photo',
    slugFrom: 'name',
    ordered: true,
    paths: ['/team', '/about'],
    fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true, max: 120 },
      { name: 'role', label: 'Role', type: 'text', required: true, max: 160 },
      { name: 'bio', label: 'Short bio', type: 'textarea', rows: 5, max: 2000, wide: true },
      { name: 'linkedin', label: 'LinkedIn link', type: 'url' },
      { name: 'photo', label: 'Portrait', type: 'image', hint: 'Square or portrait photos work best.' },
      ...order,
    ],
  },
  partners: {
    key: 'partners',
    label: 'Members and partners',
    singular: 'member',
    intro: 'Organisations shown on /partners and the homepage.',
    titleField: 'name',
    subtitleField: 'country',
    imageField: 'logo',
    badgeField: 'kind',
    ordered: true,
    paths: ['/', '/partners'],
    fields: [
      { name: 'name', label: 'Organisation', type: 'text', required: true, max: 200 },
      { name: 'country', label: 'Country', type: 'text', max: 80 },
      { name: 'kind', label: 'Type', type: 'select', options: ['Member', 'Partner'], defaultValue: 'Member', hint: 'Members belong to the network. Partners fund or collaborate.' },
      { name: 'website', label: 'Website or social page', type: 'url' },
      { name: 'logo', label: 'Logo', type: 'image', hint: 'Optional. A PNG with a clear background looks best.' },
      ...order,
    ],
  },
  gallery: {
    key: 'gallery',
    label: 'Gallery',
    singular: 'photo',
    intro: 'Photos shown on /gallery and in the homepage photo strip.',
    titleField: 'caption',
    imageField: 'image',
    ordered: true,
    paths: ['/', '/gallery'],
    fields: [
      { name: 'image', label: 'Photo', type: 'image', required: true },
      { name: 'caption', label: 'Caption', type: 'text', max: 240, wide: true },
      ...order,
    ],
  },
  publications: {
    key: 'publications',
    label: 'Publications',
    singular: 'publication',
    intro: 'Reports, manuals, briefs and articles shown on /publications.',
    titleField: 'title',
    subtitleField: 'kind',
    badgeField: 'year',
    ordered: true,
    paths: ['/publications'],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, max: 240, wide: true },
      { name: 'kind', label: 'Type', type: 'select', options: ['Report', 'Research', 'Policy brief', 'Manual', 'Article', 'Toolkit'], defaultValue: 'Report' },
      { name: 'year', label: 'Year', type: 'text', max: 10 },
      { name: 'description', label: 'Description', type: 'textarea', rows: 4, max: 1200, wide: true },
      { name: 'url', label: 'Link to the document', type: 'url', hint: 'Paste a link, or upload a PDF below.' },
      { name: 'file', label: 'PDF file', type: 'file', hint: 'PDF up to 4 MB. For bigger files, upload to Google Drive and paste the link above.' },
      ...order,
    ],
  },
  testimonials: {
    key: 'testimonials',
    label: 'Testimonials',
    singular: 'testimonial',
    intro: 'Voices from the community shown on the homepage.',
    titleField: 'name',
    subtitleField: 'role',
    imageField: 'photo',
    ordered: true,
    paths: ['/'],
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true, max: 120 },
      { name: 'role', label: 'Who they are', type: 'text', max: 160, hint: 'For example: Smallholder farmer, Oyo State' },
      { name: 'quote', label: 'Quote', type: 'textarea', rows: 5, required: true, max: 1200, wide: true },
      { name: 'photo', label: 'Photo', type: 'image' },
      ...order,
    ],
  },
} satisfies Record<string, Omit<CollectionDef, 'key'> & { key: string }>;

export type CollectionKey = keyof typeof COLLECTIONS;
export const COLLECTION_KEYS = Object.keys(COLLECTIONS) as CollectionKey[];
export const getCollection = (k: string): CollectionDef | null => (k in COLLECTIONS ? (COLLECTIONS[k as CollectionKey] as unknown as CollectionDef) : null);
