import type { Book } from '../types';

export const books: Book[] = [
  {
    id: 'book-2',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Technology',
    status: 'Reading',
    note: 'The clearest explanation of how real-world data systems are put together.'
  },
  {
    id: 'book-3',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    status: 'Read',
    note: 'A reminder that readable code is a form of respect for the next developer.'
  }
];
