
import React from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { Curriculum } from './components/Curriculum.tsx';
import { Efficiency } from './components/Efficiency.tsx';
import { About } from './components/About.tsx';
import { Enrollment } from './components/Enrollment.tsx';
import { InquiryDetails } from './components/InquiryDetails.tsx';
import { Footer } from './components/Footer.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-white">
      <Header />
      <main className="w-full pt-16">
        <Hero />
        <Curriculum />
        <Efficiency />
        <About />
        <Enrollment />
        <InquiryDetails />
      </main>
      <Footer />
    </div>
  );
};

export default App;