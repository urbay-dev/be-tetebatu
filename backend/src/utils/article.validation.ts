import { translations } from './translations.js';
import { z } from 'zod';

export const articleSchema = z.object({
  translations: translations('title', 'excerpt', 'content'),
  title: z.string().min(1, 'Title is required'),
  titleEn: z.string().trim().default(''),
  slug: z.string().optional(),
  excerpt: z.string().optional(),
  excerptEn: z.string().optional(),
  content: z.string().min(1, 'Content is required'),
  contentEn: z.string().trim().default(''),
  coverImage: z.string().optional(),
  type: z.enum(['ARTICLE', 'GUIDE', 'EVENT', 'CULTURE']).default('ARTICLE'),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
  authorId: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  publishedAt: z.coerce.date().optional(),
});

export const articleUpdateSchema = articleSchema.partial();
