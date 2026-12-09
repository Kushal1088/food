import React from 'react';
import { DemoRibbon } from '../components/DemoRibbon';
import { SectionDivider } from '../components/SectionDivider';
import { Bestsellers } from '../sections/Bestsellers';
import { Footer } from '../sections/Footer';
import { Header } from '../sections/Header';
import { Hero } from '../sections/Hero';
import { LocationSection } from '../sections/LocationSection';
import { MenuSection } from '../sections/MenuSection';
import { OfferStrip } from '../sections/OfferStrip';
import { ReviewsSection } from '../sections/ReviewsSection';
import { StorySection } from '../sections/StorySection';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <DemoRibbon />
      <Header />
      <main className="flex-1">
        <Hero />
        <SectionDivider topColor="#c8102e" bottomColor="#f5b301" accentColor="#0b8a82" />
        <OfferStrip />
        <Bestsellers />
        <SectionDivider topColor="#f5b301" bottomColor="transparent" accentColor="#c8102e" />
        <MenuSection />
        <StorySection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};
