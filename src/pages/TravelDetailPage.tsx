import { Link, useParams } from 'react-router-dom';
import { places } from '../data/travel';
import '../components/sections/Travel.css';

const TravelDetailPage = () => {
  const { slug } = useParams();
  const place = places.find((p) => p.slug === slug);

  if (!place) {
    return (
      <div className="page">
        <div className="container travel-detail">
          <Link to="/travel" className="travel-detail__back">
            ← All travels
          </Link>
          <h1 className="travel-detail__title">Travel not found</h1>
          <p className="travel-detail__lede">
            This trip doesn&apos;t exist yet.
          </p>
        </div>
      </div>
    );
  }

  const [cover, ...gallery] = place.images ?? [];

  return (
    <div className="page">
      <div className="container travel-detail">
        <Link to="/travel" className="travel-detail__back">
          ← All travels
        </Link>

        {cover && (
          <figure className="travel-detail__cover">
            <img src={cover} alt={place.place} />
          </figure>
        )}

        <div className="travel-detail__meta">
          <span>{place.date ?? place.year}</span>
          <span className="travel-card__meta-dot" aria-hidden="true">·</span>
          <span>{place.region}</span>
        </div>

        <h1 className="travel-detail__title">{place.place}</h1>
        {place.note && <p className="travel-detail__lede">{place.note}</p>}

        {place.story && (
          <div className="travel-detail__story">
            {place.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}

        {gallery.length > 0 && (
          <div className="travel-detail__gallery">
            {gallery.map((image, idx) => (
              <figure key={idx} className="travel-detail__gallery-item">
                <img src={image} alt={`${place.place} photo ${idx + 2}`} loading="lazy" />
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TravelDetailPage;
