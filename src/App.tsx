import {useEffect, useState} from 'react';
import {AboutFooter} from './components/AboutFooter';
import {HeroSection} from './components/HeroSection';
import {MenuHighlights} from './components/MenuHighlights';
import {MenuPage} from './components/MenuPage';
import {PhotoGallery} from './components/PhotoGallery';
import {ReservationPage} from './components/ReservationPage';
import type {MenuCategory, PageRoute} from './data/cafeData';

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/menu') return 'menu';
  if (hash === '#/reservation') return 'reservation';
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(getRouteFromHash);
  const [activeMenuCategory, setActiveMenuCategory] = useState<MenuCategory>('All');

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = getRouteFromHash();
      setActivePage(nextRoute);
      if (nextRoute !== 'home') {
        window.scrollTo({top: 0, behavior: 'instant'});
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageRoute, category?: MenuCategory) => {
    if (category) {
      setActiveMenuCategory(category);
    } else if (page === 'menu') {
      setActiveMenuCategory('All');
    }

    setActivePage(page);

    const targetHash =
      page === 'menu' ? '#/menu' : page === 'reservation' ? '#/reservation' : '#/';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({top: 0, behavior: 'instant'});
  };

  if (activePage === 'menu') {
    return (
      <MenuPage
        activeCategory={activeMenuCategory}
        onCategoryChange={setActiveMenuCategory}
        onNavigateHome={() => navigateTo('home')}
        onNavigateReservation={() => navigateTo('reservation')}
      />
    );
  }

  if (activePage === 'reservation') {
    return (
      <ReservationPage
        onNavigateHome={() => navigateTo('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A]">
      <HeroSection
        onNavigateMenu={() => navigateTo('menu')}
        onNavigateReservation={() => navigateTo('reservation')}
      />

      <div className="relative z-10 bg-white">
        <main>
          <MenuHighlights
            onSelectCategory={(category) => navigateTo('menu', category)}
          />
          <PhotoGallery />
        </main>

        <AboutFooter
          onNavigateMenu={() => navigateTo('menu')}
          onNavigateReservation={() => navigateTo('reservation')}
        />
      </div>
    </div>
  );
}
