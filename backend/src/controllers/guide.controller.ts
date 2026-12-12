import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma.js';
import { AppError } from '../middleware/error.js';
import { guideSchema, guideUpdateSchema } from '../utils/guide.validation.js';
import { slugify } from '../utils/slug.js';
import { supabaseStorage, generateUniqueFileName } from '../utils/upload.js';
import { env } from '../config/env.js';

const guideInclude = {
  images: { orderBy: [{ isPrimary: 'desc' as const }, { sortOrder: 'asc' as const }] },
};

export const getGuides = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const where: any = { isActive: true };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { title: { contains: search, mode: 'insensitive' } },
        { languages: { contains: search, mode: 'insensitive' } },
        { specialties: { contains: search, mode: 'insensitive' } },
      ];
    }

    const guides = await prisma.guide.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      include: guideInclude,
    });

    res.json({ success: true, message: 'Guides retrieved', data: guides });
  } catch (error) {
    next(error);
  }
};

export const getGuideBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const guide = await prisma.guide.findUnique({
      where: { slug },
      include: guideInclude,
    });

    if (!guide || !guide.isActive) throw new AppError(404, 'Guide not found');

    res.json({ success: true, message: 'Guide retrieved', data: guide });
  } catch (error) {
    next(error);
  }
};

export const adminGetGuides = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const guides = await prisma.guide.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      include: guideInclude,
    });
    res.json({ success: true, message: 'Admin guides retrieved', data: guides });
  } catch (error) {
    next(error);
  }
};

export const adminGetGuideById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const guide = await prisma.guide.findUnique({
      where: { id },
      include: guideInclude,
    });
    if (!guide) throw new AppError(404, 'Guide not found');
    res.json({ success: true, message: 'Guide retrieved', data: guide });
  } catch (error) {
    next(error);
  }
};

export const adminCreateGuide = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = guideSchema.parse(req.body);
    const slug = validatedData.slug || slugify(validatedData.name);
    if (!slug) throw new AppError(400, 'A valid slug is required');

    const existing = await prisma.guide.findUnique({ where: { slug } });
    if (existing) throw new AppError(400, 'Slug already exists');

    const guide = await prisma.guide.create({
      data: { ...validatedData, slug },
      include: guideInclude,
    });

    res.status(201).json({ success: true, message: 'Guide created', data: guide });
  } catch (error) {
    next(error);
  }
};

export const adminUpdateGuide = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const validatedData = guideUpdateSchema.parse(req.body);

    const guide = await prisma.guide.findUnique({ where: { id } });
    if (!guide) throw new AppError(404, 'Guide not found');

    let slug = guide.slug;
    if (validatedData.name) {
      slug = validatedData.slug || slugify(validatedData.name);
    } else if (validatedData.slug) {
      slug = validatedData.slug;
    }
    if (!slug) throw new AppError(400, 'A valid slug is required');

    if (slug !== guide.slug) {
      const existing = await prisma.guide.findUnique({ where: { slug } });
      if (existing) throw new AppError(400, 'Slug already exists');
    }

    const updated = await prisma.guide.update({
      where: { id },
      data: { ...validatedData, slug },
      include: guideInclude,
    });

    res.json({ success: true, message: 'Guide updated', data: updated });
  } catch (error) {
    next(error);
  }
};

export const adminDeleteGuide = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const guide = await prisma.guide.findUnique({ where: { id }, include: { images: true } });
    if (!guide) throw new AppError(404, 'Guide not found');

    for (const image of guide.images) {
      await supabaseStorage.deleteFile(image.bucket, image.storagePath);
    }
    await prisma.guide.delete({ where: { id } });

    res.json({ success: true, message: 'Guide deleted' });
  } catch (error) {
    next(error);
  }
};

export const adminUploadGuideImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    if (!req.file) throw new AppError(400, 'Image file is required');

    const guide = await prisma.guide.findUnique({ where: { id } });
    if (!guide) throw new AppError(404, 'Guide not found');

    const fileName = generateUniqueFileName(req.file.originalname);
    const storagePath = `guides/${id}/${fileName}`;
    const uploaded = await supabaseStorage.uploadFile(env.SUPABASE_BUCKET, storagePath, req.file);

    const count = await prisma.guideImage.count({ where: { guideId: id } });
    const image = await prisma.guideImage.create({
      data: {
        guideId: id,
        bucket: uploaded.bucket,
        storagePath: uploaded.storagePath,
        url: uploaded.url,
        alt: req.body.alt || guide.name,
        isPrimary: count === 0,
        sortOrder: count,
      },
    });

    if (count === 0) {
      await prisma.guideImage.updateMany({
        where: { guideId: id, id: { not: image.id } },
        data: { isPrimary: false },
      });
    }

    res.status(201).json({ success: true, message: 'Image uploaded', data: image });
  } catch (error) {
    next(error);
  }
};

export const adminDeleteGuideImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id, imageId } = req.params;
    const image = await prisma.guideImage.findFirst({ where: { id: imageId, guideId: id } });
    if (!image) throw new AppError(404, 'Image not found');

    await supabaseStorage.deleteFile(image.bucket, image.storagePath);
    await prisma.guideImage.delete({ where: { id: imageId } });

    if (image.isPrimary) {
      const next = await prisma.guideImage.findFirst({
        where: { guideId: id },
        orderBy: { sortOrder: 'asc' },
      });
      if (next) await prisma.guideImage.update({ where: { id: next.id }, data: { isPrimary: true } });
    }

    res.json({ success: true, message: 'Image deleted' });
  } catch (error) {
    next(error);
  }
};

export const adminSetPrimaryGuideImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id, imageId } = req.params;
    const image = await prisma.guideImage.findFirst({ where: { id: imageId, guideId: id } });
    if (!image) throw new AppError(404, 'Image not found');

    const [, updated] = await prisma.$transaction([
      prisma.guideImage.updateMany({ where: { guideId: id }, data: { isPrimary: false } }),
      prisma.guideImage.update({ where: { id: imageId }, data: { isPrimary: true } }),
    ]);

    res.json({ success: true, message: 'Primary image updated', data: updated });
  } catch (error) {
    next(error);
  }
};
