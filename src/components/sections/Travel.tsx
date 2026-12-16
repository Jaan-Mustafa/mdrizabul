import { places } from '../../data/travel';
import './Travel.css';

const Travel = () => {
  return (
    <section id="travel" className="travel">
      <div className="container">
        <div className="section-head">
          <p className="section-head__label">04 — Travel</p>
          <h2 className="section-head__title">Places I&apos;ve been</h2>
          <p className="section-head__subtitle">
            A running log of cities, trips, and the places that shaped my journey.
          </p>
        </div>

        <div className="travel__grid">
          {places.map((place, index) => (
            <article key={place.id} className="travel-card">
              <div className="travel-card__top">
                <span className="travel-card__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="travel-card__year">{place.year}</span>
              </div>
              <h3 className="travel-card__place">{place.place}</h3>
              <p className="travel-card__region">{place.region}</p>
              <p className="travel-card__note">{place.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Travel;
