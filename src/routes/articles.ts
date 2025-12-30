import express, { Request, Response, NextFunction } from 'express';
import { validate, validateParams } from '../middleware/validate.js';
import {
  createArticle,
  getArticleById,
  getArticles,
  deleteArticle,
} from '../service/arcticlesService.js';
import { articleIdSchema, createArticleSchema } from '../schemas/arcticlesSchema.js';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

/**
 * Gets all articles
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The articles as a JSON object
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const articles = await getArticles();
    res.json(articles);
  } catch (error) {
    next(error);
  }
});

/**
 * Gets an article by their ID
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The article as a JSON object
 */
router.get(
  '/:id',
  validateParams(articleIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const article = await getArticleById(req.params.id);
      res.json(article);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Creates an article
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The article as a JSON object
 */
router.post(
  '/',
  validate(createArticleSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const article = await createArticle({ id: uuidv4(), ...req.body });
      res.status(201).json(article);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Deletes an article by their ID
 * @param req - The request object
 * @param res - The response object
 * @param next - The next function
 * @returns The message as a JSON object
 */
router.delete(
  '/:id',
  validateParams(articleIdSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deleteArticle(req.params.id);
      res.status(200).json({ message: 'Article deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
