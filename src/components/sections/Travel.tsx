import { Link } from 'react-router-dom';
import type { TravelPlace } from '../../types';
import { places } from '../../data/travel';
import './Travel.css';

const Travel = () => {
  const sortedPlaces = [...places].sort((a, b) =>
    (b.startDate ?? b.year).localeCompare(a.startDate ?? a.year)
  );

  const placesByYear = sortedPlaces.reduce<Record<string, TravelPlace[]>>(
    (acc, place) => {
      const year = place.startDate?.slice(0, 4) ?? place.year;
      if (!acc[year]) acc[year] = [];
      acc[year].push(place);
      return acc;
    },
    {}
  );

  const years = Object.keys(placesByYear).sort((a, b) => b.localeCompare(a));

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

        <div className="travel__years">
          {years.map((year) => (
            <div key={year} className="travel__year">
              <div className="travel__year-head">
                <h3 className="travel__year-title">{year}</h3>
                <span className="travel__year-count">
                  {placesByYear[year].length}{' '}
                  {placesByYear[year].length === 1 ? 'trip' : 'trips'}
                </span>
              </div>

              <div className="travel__grid">
                {placesByYear[year].map((place) => (
                  <Link
                    key={place.id}
                    to={`/travel/${place.slug}`}
                    className="travel-card"
                  >
                    {place.images?.[0] && (
                      <div className="travel-card__cover">
                        <img src={place.images[0]} alt={place.place} loading="lazy" />
                      </div>
                    )}

                    <div className="travel-card__body">
                      <div className="travel-card__meta">
                        <span>{place.date ?? place.year}</span>
                        <span className="travel-card__meta-dot" aria-hidden="true">·</span>
                        <span>{place.region}</span>
                      </div>

                      <h4 className="travel-card__title">{place.place}</h4>
                      <p className="travel-card__note">{place.note}</p>
                      <span className="travel-card__cta">Read the story →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Travel;
