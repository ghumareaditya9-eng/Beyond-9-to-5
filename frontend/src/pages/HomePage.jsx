import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedTreks from '../components/home/FeaturedTreks';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AdventureCategories from '../components/home/AdventureCategories';
import TestimonialsSection from '../components/home/TestimonialsSection';
import InstagramFeed from '../components/home/InstagramFeed';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedTreks />
      <AdventureCategories />
      <WhyChooseUs />
      <TestimonialsSection />
      <InstagramFeed />
    </div>
  );
};

export default HomePage;
