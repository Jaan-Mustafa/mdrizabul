import { journey } from '../../data/journey';
import './Journey.css';

const Journey = () => {
  return (
    <section id="journey" className="journey">
      <div className="container">
        <div className="section-head">
          <p className="section-head__label">My journey</p>
          <h2 className="section-head__title">Timeline</h2>
        </div>

        <div className="journey-timeline">
          {journey.map((item, index) => (
            <div key={item.id} className="journey-item">
              <div className="journey-item__marker">
                <div className="journey-item__year">{item.year}</div>
                <div className="journey-item__dot"></div>
                {index < journey.length - 1 && (
                  <div className="journey-item__line"></div>
                )}
              </div>

              <div className="journey-item__content">
                <h3 className="journey-item__title">{item.title}</h3>
                {item.subtitle && (
                  <p className="journey-item__subtitle">{item.subtitle}</p>
                )}
                <p className="journey-item__period">{item.period}</p>

                <div className="journey-item__description">
                  {item.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
