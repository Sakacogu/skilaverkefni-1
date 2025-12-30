import { getArticles } from './arcticlesService';
import { NotFoundError } from '../middleware/errorHandler';
import { authorSchema } from '../schemas/authorsSchema';
import z from 'zod';
import { readFile, writeFile, authorsFilePath } from './utils/files.ts';

/**
 * Gets all authors from the authors file
 * @returns The authors as a JSON object
 */
export const getAuthors = async () => {
  const authors = await readFile(authorsFilePath);

  return authors;
};

/**
 * Gets an author by their ID
 * @param id - The ID of the author to get
 * @returns The author as a JSON object
 */
export const getAuthorById = async (id: string) => {
  const authors = await getAuthors();
  const author = authors.find((author: any) => author.id === id);

  if (!author) {
    throw new NotFoundError('Author not found');
  }

  return author;
};

/**
 * Creates an author
 * @param author - The author to create
 * @returns The author as a JSON object
 */
export const createAuthor = async (author: z.infer<typeof authorSchema>) => {
  try {
    const authors = await getAuthors();
    authors.push(author);
    await writeFile(authorsFilePath, authors);
    return author;
  } catch (error) {
    console.error('Error creating author:', error);
    throw new Error('Failed to create author');
  }
};

/**
 * Deletes an author by their ID
 * @param id - The ID of the author to delete
 * @returns The message as a JSON object
 */
export const deleteAuthor = async (id: string) => {
  const authors = await getAuthors();
  const filteredAuthors = authors.filter((author: any) => author.id !== id);
  if (filteredAuthors.length === authors.length) {
    throw new NotFoundError('Author not found');
  }
  await writeFile(authorsFilePath, filteredAuthors);
  return { message: 'Author deleted successfully' };
};

/**
 * Gets all articles by an author's ID
 * @param id - The ID of the author to get articles for
 * @returns The articles as a JSON object
 */
export const getArticlesByAuthorId = async (id: string) => {
  const author = await getAuthorById(id);

  if (!author) {
    throw new NotFoundError('Author not found');
  }
  const articles = await getArticles();
  const articlesByAuthor = articles.filter(
    (article: any) => article.authorId === author.id
  );
  return articlesByAuthor;
};
