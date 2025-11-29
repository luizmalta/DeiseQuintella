import React from 'react';

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  background?: 'light' | 'warm' | 'white';
}

const Section: React.FC<SectionProps> = ({ id, className = '', children, background = 'white' }) => {
  const bgColors = {
    white: 'bg-white',
    light: 'bg-brand-50',
    warm: 'bg-brand-100',
  };

  return (
    <section id={id} className={`py-20 md:py-28 ${bgColors[background]} ${className}`}>
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {children}
      </div>
    </section>
  );
};

export default Section;