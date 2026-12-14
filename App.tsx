import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import AboutPage from './components/AboutPage';
import Services from './components/Services';
import ServicesPage from './components/ServicesPage';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Faq from './components/Faq';
import { PageType, RouteState, parsePath, pathFor, getRouteMeta } from './seo';

const BASE = import.meta.env.BASE_URL; // '/mizarstvo-kosi/'

const relativePath = (pathname: string) =>
  pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '');

interface AppProps {
  /** Path relative to the site base; set during prerendering. */
  initialPath?: string;
}

function App({ initialPath }: AppProps) {
  const [route, setRoute] = useState<RouteState>(() =>
    parsePath(initialPath ?? (typeof window !== 'undefined' ? relativePath(window.location.pathname) : ''))
  );
  const { page: currentPage, serviceId: targetServiceId } = route;

  useEffect(() => {
    // Old links used hash routes (#galerija); move them to the real URL.
    const legacy = window.location.hash.replace('#', '');
    if (legacy && ['domov', 'o-nas', 'storitve', 'galerija', 'kontakt'].includes(legacy)) {
      const next = parsePath(legacy === 'domov' ? '' : legacy);
      window.history.replaceState(null, '', BASE + pathFor(next.page, next.serviceId));
      setRoute(next);
    }

    const handlePopState = () => setRoute(parsePath(relativePath(window.location.pathname)));
    window.addEventListener('popstate', handlePopState);

    // Handle clicks on any internal link (<a href="storitve/">) without a full reload.
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE)) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // files (images, xml...)
      e.preventDefault();
      const next = parsePath(relativePath(url.pathname));
      window.history.pushState(null, '', BASE + pathFor(next.page, next.serviceId));
      setRoute(next);
    };
    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  // Keep title / description / canonical in sync and scroll to top on page change
  useEffect(() => {
    const meta = getRouteMeta(route);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', new URL(meta.path, window.location.origin + BASE).href);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage, targetServiceId]);

  const navigateTo = (page: string, serviceId: string | null = null) => {
    const next: RouteState = { page: page as PageType, serviceId: page === 'storitve' ? serviceId : null };
    window.history.pushState(null, '', BASE + pathFor(next.page, next.serviceId));
    setRoute(next);
  };

  const handleServiceClick = (serviceId: string | null) => navigateTo('storitve', serviceId);

  return (
    <div className="min-h-screen bg-wood-50 flex flex-col">
      <Header onNavigate={navigateTo} activePage={currentPage} />

      <main className="flex-grow">
        {currentPage === 'domov' && (
          <>
            <Hero onContactClick={() => navigateTo('kontakt')} />
            <About />
            <Services onServiceClick={handleServiceClick} />
          </>
        )}

        {currentPage === 'o-nas' && <AboutPage />}

        {currentPage === 'storitve' && (
          <ServicesPage
            initialServiceId={targetServiceId}
            onSelectService={handleServiceClick}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'galerija' && <Gallery isPreview={false} />}

        {currentPage === 'kontakt' && (
          <>
            <Contact />
            <Faq />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
