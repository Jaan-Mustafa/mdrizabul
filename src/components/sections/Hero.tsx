import { Link } from 'react-router-dom';
import { heroData } from '../../data/hero';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__text">
            <p className="hero__eyebrow">{heroData.eyebrow}</p>
            <h1 className="hero__name">{heroData.name}</h1>
            <p className="hero__tagline">{heroData.tagline}</p>
            <p className="hero__intro">{heroData.intro}</p>

            <div className="hero__actions">
              <Link to="/projects" className="hero__button hero__button--primary">
                View my work
              </Link>
              <Link to="/about" className="hero__button">
                About me
              </Link>
            </div>

            <div className="hero__social">
              {heroData.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>

          {heroData.profileImage && (
            <div className="hero__image">
              <div className="hero__image-frame">
                <img
                  src={heroData.profileImage}
                  alt={heroData.name}
                  className="hero__profile-img"
                />
              </div>
              <span className="hero__image-caption">MD Rizabul · Bengaluru</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
