import { pgSchema, uuid, text, integer, boolean, timestamp, customType, index, uniqueIndex } from 'drizzle-orm/pg-core';

/** Every YARN table lives in its own "yarn" schema, kept apart from anything else in the database. */
export const yarn = pgSchema('yarn');

const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => 'bytea' });

const timestamps = {
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
};
const ordering = {
  sortOrder: integer('sort_order').notNull().default(50),
  visible: boolean('visible').notNull().default(true),
};

export const users = yarn.table(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    email: text('email').notNull(),
    name: text('name').notNull(),
    passwordHash: text('password_hash').notNull(),
    role: text('role').$type<'ADMIN' | 'EDITOR'>().notNull().default('EDITOR'),
    active: boolean('active').notNull().default(true),
    lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
    ...timestamps,
  },
  (t) => [uniqueIndex('users_email_idx').on(t.email)],
);

export const sessions = yarn.table(
  'sessions',
  {
    id: text('id').primaryKey(),
    userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    userAgent: text('user_agent'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('sessions_user_idx').on(t.userId)],
);

export const media = yarn.table('media', {
  id: uuid('id').primaryKey().defaultRandom(),
  filename: text('filename').notNull(),
  mime: text('mime').notNull(),
  size: integer('size').notNull(),
  width: integer('width'),
  height: integer('height'),
  data: bytea('data').notNull(),
  uploadedBy: uuid('uploaded_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

/** Messages from the contact, get involved and newsletter forms. */
export const messages = yarn.table(
  'messages',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reference: text('reference').notNull(),
    kind: text('kind').$type<'CONTACT' | 'VOLUNTEER' | 'PARTNER' | 'DONATE' | 'NEWSLETTER'>().notNull(),
    status: text('status').$type<'NEW' | 'IN_PROGRESS' | 'CLOSED' | 'SPAM'>().notNull().default('NEW'),
    name: text('name'),
    email: text('email').notNull(),
    phone: text('phone'),
    organisation: text('organisation'),
    subject: text('subject'),
    message: text('message'),
    sourcePath: text('source_path'),
    ipHash: text('ip_hash'),
    internalNotes: text('internal_notes'),
    emailNotified: boolean('email_notified').notNull().default(false),
    ...timestamps,
  },
  (t) => [uniqueIndex('messages_reference_idx').on(t.reference), index('messages_status_idx').on(t.status, t.createdAt)],
);

export const posts = yarn.table(
  'posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull(),
    title: text('title').notNull(),
    category: text('category').notNull(),
    authorName: text('author_name').notNull(),
    excerpt: text('excerpt').notNull(),
    /** Plain text. Blank line = new paragraph, "## " = subheading, "> " = quote. */
    body: text('body').notNull(),
    coverImage: text('cover_image'),
    coverAlt: text('cover_alt'),
    externalUrl: text('external_url'),
    status: text('status').$type<'DRAFT' | 'PUBLISHED'>().notNull().default('DRAFT'),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    ...timestamps,
  },
  (t) => [uniqueIndex('posts_slug_idx').on(t.slug), index('posts_pub_idx').on(t.status, t.publishedAt)],
);

export const projects = yarn.table(
  'projects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull(),
    title: text('title').notNull(),
    stage: text('stage').$type<'Current' | 'Past'>().notNull().default('Current'),
    tagline: text('tagline'),
    summary: text('summary').notNull(),
    body: text('body').notNull(),
    location: text('location'),
    period: text('period'),
    partners: text('partners'),
    highlight: text('highlight'),
    coverImage: text('cover_image'),
    ...ordering,
    ...timestamps,
  },
  (t) => [uniqueIndex('projects_slug_idx').on(t.slug)],
);

export const teamMembers = yarn.table(
  'team_members',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull(),
    name: text('name').notNull(),
    role: text('role').notNull(),
    bio: text('bio'),
    photo: text('photo'),
    linkedin: text('linkedin'),
    ...ordering,
    ...timestamps,
  },
  (t) => [uniqueIndex('team_slug_idx').on(t.slug)],
);

export const partners = yarn.table('partners', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  country: text('country'),
  website: text('website'),
  logo: text('logo'),
  kind: text('kind').$type<'Member' | 'Partner'>().notNull().default('Member'),
  ...ordering,
  ...timestamps,
});

export const galleryItems = yarn.table('gallery_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  image: text('image').notNull(),
  caption: text('caption'),
  ...ordering,
  ...timestamps,
});

export const publications = yarn.table('publications', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: text('title').notNull(),
  kind: text('kind').notNull().default('Report'),
  description: text('description'),
  url: text('url'),
  file: text('file'),
  year: text('year'),
  ...ordering,
  ...timestamps,
});

export const testimonials = yarn.table('testimonials', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  role: text('role'),
  quote: text('quote').notNull(),
  photo: text('photo'),
  ...ordering,
  ...timestamps,
});

/** Simple key and value store for editable site text and contact details. */
export const settings = yarn.table('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull().default(''),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const auditLog = yarn.table('audit_log', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  action: text('action').notNull(),
  entity: text('entity').notNull(),
  entityId: text('entity_id'),
  detail: text('detail'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;
export type Partner = typeof partners.$inferSelect;
export type GalleryItem = typeof galleryItems.$inferSelect;
export type Publication = typeof publications.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
