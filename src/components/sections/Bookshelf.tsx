import { books } from '../../data/books';
import './Bookshelf.css';

const Bookshelf = () => {
  return (
    <section id="bookshelf" className="bookshelf">
      <div className="container">
        <div className="section-head">
          <p className="section-head__label">03 — Bookshelf</p>
          <h2 className="section-head__title">What I&apos;m reading</h2>
          <p className="section-head__subtitle">
            Books on finance, technology, and everything in between.
          </p>
        </div>

        <div className="bookshelf__list">
          {books.map((book) => (
            <article key={book.id} className="book">
              <span className="book__spine" aria-hidden="true"></span>
              <div className="book__body">
                <div className="book__header">
                  <h3 className="book__title">{book.title}</h3>
                  <span
                    className={`book__status ${
                      book.status === 'Reading'
                        ? 'book__status--reading'
                        : 'book__status--read'
                    }`}
                  >
                    {book.status}
                  </span>
                </div>
                <p className="book__meta">
                  {book.author} · {book.category}
                </p>
                {book.note && <p className="book__note">{book.note}</p>}
                {book.link && (
                  <a
                    href={book.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="book__link"
                  >
                    More →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bookshelf;
