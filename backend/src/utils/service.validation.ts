import { translations } from './translations.js';
import { z } from 'zod';

export const serviceSchema = z.object({
  translations: translations('name', 'description', 'shortDescription', 'address', 'directions', 'vehicleType'),
  name: z.string().min(1, 'Name is required'),
  slug: z.string().optional(),
  description: z.string().nullish(),
  descriptionEn: z.string().nullish(),
  shortDescription: z.string().optional(),
  shortDescriptionEn: z.string().optional(),
  categoryId: z.string().min(1, 'Category ID is required'),
  areaId: z.string().nullable().optional(),
  address: z.string().optional(),
  latitude: z.coerce.number().min(-90).max(90).nullable().optional(),
  longitude: z.coerce.number().min(-180).max(180).nullable().optional(),
  googleMapsUrl: z.union([z.string().url(), z.literal("")]).optional(),
  directions: z.string().optional(),
  directionsEn: z.string().optional(),
  openingHours: z.any().optional(),
  vehicleType: z.string().optional(),
  passengerCapacity: z.coerce.number().int().min(1).nullable().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
  isFeatured: z.boolean().default(false),
  isRecommended: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  publishedAt: z.coerce.date().optional(),
  
  // Relational data (handled in transactions in controller)
  contacts: z.array(z.object({
    type: z.enum(['WHATSAPP', 'PHONE', 'EMAIL', 'WEBSITE', 'INSTAGRAM', 'FACEBOOK', 'OTHER']),
    label: z.string().nullish(),
    value: z.string().min(1),
    isPrimary: z.boolean().optional(),
  })).optional(),
  
  facilities: z.array(z.object({
    translations: translations('name'),
    name: z.string().min(1),
    nameEn: z.string().trim().default(''),
    icon: z.string().nullish(),
  })).optional(),
  
  features: z.array(z.object({
    translations: translations('name', 'description'),
    name: z.string().min(1),
    nameEn: z.string().trim().default(''),
    description: z.string().nullish(),
    descriptionEn: z.string().nullish(),
  })).optional(),
  
  prices: z.array(z.object({
    translations: translations('label', 'unit'),
    label: z.string().min(1),
    labelEn: z.string().trim().default(''),
    type: z.enum(['FIXED', 'RANGE', 'STARTING_FROM', 'FREE', 'CONTACT_FOR_PRICE']),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    currency: z.string().default('IDR'),
    unit: z.string().nullish(),
    unitEn: z.string().nullish(),
  })).optional(),
});

export const serviceUpdateSchema = serviceSchema.partial();
