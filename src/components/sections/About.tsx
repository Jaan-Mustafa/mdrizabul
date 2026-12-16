import { Link } from 'react-router-dom';
import { aboutData } from '../../data/about';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__intro">
            <div className="section-head">
              <p className="section-head__label">01 — About me</p>
              <h2 className="section-head__title">Who I am &amp; what I do</h2>
            </div>

            <div className="about__paragraphs">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="about__facts">
              {aboutData.quickFacts.map((fact) => (
                <div key={fact.label} className="about__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <Link to="/experience" className="about__link">
              View full experience →
            </Link>
          </div>

          <div className="about__focus">
            <h3 className="about__focus-title">What I do</h3>
            <ul className="about__focus-list">
              {aboutData.focuses.map((focus, index) => (
                <li key={focus.title} className="about__focus-item">
                  <span className="about__focus-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4>{focus.title}</h4>
                    <p>{focus.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
