import { translations } from './translations.js';
import { z } from 'zod';

export const guideSchema = z.object({
  translations: translations('title', 'bio', 'specialties', 'languages'),
  name: z.string().min(1, 'Name is required'),
  slug: z.string().optional(),
  title: z.string().optional(),
  titleEn: z.string().optional(),
  bio: z.string().optional(),
  bioEn: z.string().optional(),
  languages: z.string().optional(),
  specialties: z.string().optional(),
  experienceYears: z.coerce.number().int().min(0).max(80).nullable().optional(),
  phone: z.string().optional(),
  whatsapp: z.string().optional(),
  email: z.union([z.string().email(), z.literal('')]).optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
});

export const guideUpdateSchema = guideSchema.partial();
