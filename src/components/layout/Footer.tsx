import { Link } from 'react-router-dom';
import { heroData } from '../../data/hero';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__info">
            <p className="footer__copyright">
              Md Rizabul © 2022–{currentYear}
            </p>
          </div>

          <div className="footer__links">
            <Link to="/experience" className="footer__link">
              Experience
            </Link>
            <Link to="/blog" className="footer__link">
              Blog
            </Link>
            {heroData.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
