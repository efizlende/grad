import React from 'react';
import Header from '../components/guest/Header';
import HeroSection from '../components/guest/HeroSection';
import EventInfoCards from '../components/guest/EventInfoCards';
import DressCodeSection from '../components/guest/DressCodeSection';
import RegistrationSection from '../components/guest/RegistrationSection';
import Footer from '../components/Footer';

const LandingPage: React.FC = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <EventInfoCards />
      <DressCodeSection />
      <RegistrationSection />
      <Footer />
    </>
  );
};

export default LandingPage;
