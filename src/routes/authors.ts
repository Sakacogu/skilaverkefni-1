import express, { Request, Response, NextFunction } from 'express';
import {
  createAuthor,
  getAuthorById,
  getAuthors,
  deleteAuthor,
  getArticlesByAuthorId,
} from '../service/authorsService';
import { authorIdSchema, createAuthorSchema } from '../schemas/authorsSchema';
import { validate, validateParams } from '../middleware/validate';
const router = express.Router();
import { v4 as uuidv4 } from 'uuid';

/**
 * Gets all authors
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The authors as a JSON object
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authors = await getAuthors();
    res.json(authors);
  } catch (error) {
    next(error);
  }
});

/**
 * Gets an author by their ID
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The author as a JSON object
 */
router.get(
  '/:id',
  validateParams(authorIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const author = await getAuthorById(req.params.id);
      res.json(author);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Gets all articles by an author's ID
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The articles as a JSON object
 */
router.get(
  '/:id/articles',
  validateParams(authorIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const articles = await getArticlesByAuthorId(req.params.id);
      res.json(articles);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Creates an author
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The author as a JSON object
 */
router.post(
  '/',
  validate(createAuthorSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const newAuthor = await createAuthor({ id: uuidv4(), ...req.body });
      res.status(201).json(newAuthor);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Deletes an author by their ID
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The message as a JSON object
 */
router.delete(
  '/:id',
  validateParams(authorIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deleteAuthor(req.params.id);
      res.status(200).json({ message: 'Author deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
