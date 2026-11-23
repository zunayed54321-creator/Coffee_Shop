import {useState} from 'react';
import {AboutFooter} from './components/AboutFooter';
import {HeroSection} from './components/HeroSection';
import {MenuHighlights} from './components/MenuHighlights';
import {MenuSection} from './components/MenuSection';
import {PhotoGallery} from './components/PhotoGallery';
import {ReservationModal} from './components/ReservationModal';
import type {MenuCategory} from './data/cafeData';

export default function App() {
  const [activeMenuCategory, setActiveMenuCategory] = useState<MenuCategory>('All');
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A]">
      <HeroSection onOpenReservation={() => setIsReservationOpen(true)} />

      <div className="relative z-10 bg-white">
        <main>
          <MenuHighlights onSelectCategory={setActiveMenuCategory} />
          <PhotoGallery />
          <MenuSection
            activeCategory={activeMenuCategory}
            onCategoryChange={setActiveMenuCategory}
            onOpenReservation={() => setIsReservationOpen(true)}
          />
        </main>

        <AboutFooter onOpenReservation={() => setIsReservationOpen(true)} />
      </div>

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
