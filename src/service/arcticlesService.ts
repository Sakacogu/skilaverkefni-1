import { NotFoundError } from '../middleware/errorHandler.ts';
import { articleSchema } from '../schemas/arcticlesSchema.ts';
import { articlesFilePath } from './utils/files.ts';
import { writeFile, readFile } from './utils/files.ts';
import z from 'zod';

/**
 * Gets all articles from the articles file
 * @returns The articles as a JSON object
 */
export const getArticles = async () => {
  const articles = await readFile(articlesFilePath);
  return articles;
};

/**
 * Gets an article by their ID
 * @param id - The ID of the article to get
 * @returns The article as a JSON object
 */
export const getArticleById = async (id: string) => {
  const articles = await getArticles();
  const article = articles.find((article: any) => article.id === id);
  if (!article) {
    throw new NotFoundError('Article not found');
  }
  return article;
};

/**
 * Creates an article
 * @param article - The article to create
 * @returns The article as a JSON object
 */
export const createArticle = async (article: z.infer<typeof articleSchema>) => {
  try {
    const articles = await getArticles();
    articles.push(article);
    await writeFile(articlesFilePath, articles);
    return article;
  } catch (error) {
    console.error('Error creating article:', error);
    throw new Error('Failed to create article');
  }
};

/**
 * Deletes an article by their ID
 * @param id - The ID of the article to delete
 * @returns The message as a JSON object
 */
export const deleteArticle = async (id: string) => {
  const articles = await getArticles();
  const filteredArticles = articles.filter((article: any) => article.id !== id);
  if (filteredArticles.length === articles.length) {
    throw new NotFoundError('Article not found');
  }
  await writeFile(articlesFilePath, filteredArticles);
};
