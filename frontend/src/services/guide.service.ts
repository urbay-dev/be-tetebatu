import type { Translatable } from '../types/translations';
import api from './api';

export interface GuideImage {
  id: string;
  guideId: string;
  bucket: string;
  storagePath: string;
  url: string;
  alt?: string;
  isPrimary: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Guide extends Translatable {
  id: string;
  name: string;
  slug: string;
  title?: string;
  titleEn?: string;
  bio?: string;
  bioEn?: string;
  languages?: string;
  specialties?: string;
  experienceYears?: number;
  phone?: string;
  whatsapp?: string;
  email?: string;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  images?: GuideImage[];
}

export interface CreateGuideInput extends Translatable {
  name: string;
  slug?: string;
  title?: string;
  titleEn?: string;
  bio?: string;
  bioEn?: string;
  languages?: string;
  specialties?: string;
  experienceYears?: number;
  phone?: string;
  whatsapp?: string;
  email?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  sortOrder?: number;
}

export interface UpdateGuideInput extends Partial<CreateGuideInput> {}

export const guideService = {
  getPublic: async (): Promise<Guide[]> => {
    const response = await api.get('/v1/guides');
    return response.data.data;
  },

  getAll: async (): Promise<Guide[]> => {
    const response = await api.get('/v1/guides/admin');
    return response.data.data;
  },

  getById: async (id: string): Promise<Guide> => {
    const response = await api.get(`/v1/guides/admin/${id}`);
    return response.data.data;
  },

  create: async (data: CreateGuideInput): Promise<Guide> => {
    const response = await api.post('/v1/guides/admin', data);
    return response.data.data;
  },

  update: async (id: string, data: UpdateGuideInput): Promise<Guide> => {
    const response = await api.patch(`/v1/guides/admin/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/v1/guides/admin/${id}`);
  },

  uploadImage: async (id: string, file: File, alt?: string): Promise<GuideImage> => {
    const body = new FormData();
    body.append('image', file);
    if (alt) body.append('alt', alt);
    const response = await api.post(`/v1/guides/admin/${id}/images`, body);
    return response.data.data;
  },

  deleteImage: async (id: string, imageId: string): Promise<void> => {
    await api.delete(`/v1/guides/admin/${id}/images/${imageId}`);
  },

  setPrimaryImage: async (id: string, imageId: string): Promise<GuideImage> => {
    const response = await api.patch(`/v1/guides/admin/${id}/images/${imageId}/primary`);
    return response.data.data;
  },
};
