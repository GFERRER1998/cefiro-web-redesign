import Hero from '../components/home/Hero';
import Calculator from '../components/home/Calculator';
import HowItWorks from '../components/home/HowItWorks';
import SocialProof from '../components/home/SocialProof';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <Calculator />
      <HowItWorks />
      <SocialProof />
    </div>
  );
};

export default Home;
