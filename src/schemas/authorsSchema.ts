import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

export const authorSchema = z.object({
  id: z
    .string()
    .uuid()
    .default(() => uuidv4()),
  name: z.string({ required_error: "Name is required" }).min(1, 'Name is required').max(100, "Name must be at most 100 characters"),
  email: z.string({ required_error: "Email is required" }).min(1, 'Email is required').email('Invalid email format'),
  bio: z.string().optional(),
});

export const authorIdSchema = z.object({
  id: z.string().uuid('ID must be a valid UUID'),
});

export const createAuthorSchema = authorSchema.omit({ id: true });
