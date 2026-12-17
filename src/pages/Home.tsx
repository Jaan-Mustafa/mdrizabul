import Hero from '../components/sections/Hero';
import Journey from '../components/sections/Journey';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <Journey />
    </div>
  );
};

export default Home;
