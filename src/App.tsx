/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import type { PageId, ParsedRoute } from './types/studio';
import { buildRoutePath, getPageSeo, parseRoute } from './utils/studioLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { WritingPage } from './pages/WritingPage';
import { WritingDetailPage } from './pages/WritingDetailPage';
import { StudioDeskPage } from './pages/StudioDeskPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { page: 'home' }
  );
  const [pendingProjectType, setPendingProjectType] = useState<string>('');

  const syncDocumentSeo = useCallback((nextRoute: ParsedRoute) => {
    const seo = getPageSeo(nextRoute);
    document.title = seo.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, []);

  useEffect(() => {
    syncDocumentSeo(route);
  }, [route, syncDocumentSeo]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page: PageId, slug?: string) => {
    const nextRoute: ParsedRoute = { page, slug };
    const nextPath = buildRoutePath(page, slug);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, []);

  const handleInquireService = useCallback(
    (projectType: string) => {
      setPendingProjectType(projectType);
      navigate('contact');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col bg-warm-ivory font-sans text-espresso">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-espresso focus:px-4 focus:py-2 focus:text-warm-ivory"
      >
        Skip to main content
      </a>

      <Header currentPage={route.page} onNavigate={(page) => navigate(page)} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'about' && <AboutPage onNavigate={(page) => navigate(page)} />}
        {route.page === 'services' && (
          <ServicesPage
            onNavigate={(page) => navigate(page)}
            onInquireService={handleInquireService}
          />
        )}
        {route.page === 'portfolio' && <PortfolioPage onNavigate={navigate} />}
        {route.page === 'project-detail' && (
          <ProjectDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onInquireService={handleInquireService}
          />
        )}
        {(route.page === 'writing' || route.page === 'journal') && (
          <WritingPage onNavigate={navigate} />
        )}
        {(route.page === 'writing-detail' || route.page === 'journal-article') && (
          <WritingDetailPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'studio-desk' && (
          <StudioDeskPage onNavigate={(page) => navigate(page)} />
        )}
        {route.page === 'contact' && <ContactPage initialProjectType={pendingProjectType} />}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
    </div>
  );
}
