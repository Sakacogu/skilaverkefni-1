import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

export const articleSchema = z.object({
  id: z
    .string()
    .uuid()
    .default(() => uuidv4()),
  title: z.string().min(1, 'Title is required').max(100, 'Title must be at most 100 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  authorId: z.string().uuid('Author ID must be a valid UUID'),
});

export const articleIdSchema = z.object({
  id: z.string().uuid('ID must be a valid UUID'),
});

export const createArticleSchema = articleSchema.omit({ id: true });