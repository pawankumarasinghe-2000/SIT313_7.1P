import React from 'react';
import HeroSection from './HeroSection';
import FeaturedArticles from './FeaturedArticles';
import FeaturedTutorials from './FeaturedTutorials';
import DailyInsider from './DailyInsider';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="home">
      <HeroSection />
      <FeaturedArticles />
      <FeaturedTutorials />
      <DailyInsider />
      <Footer />
    </div>
  );
};

export default Home; 