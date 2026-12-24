import { useCallback, useEffect, useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Pricing from './components/Pricing';
import Services from './components/Services';
import Manifesto from './components/Manifesto';
import Process from './components/Process';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCta from './components/MobileCta';
import ServicesPage from './pages/ServicesPage';
import ServicePage from './pages/ServicePage';
import PricingPage from './pages/PricingPage';
import FaqPage from './pages/FaqPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PortfolioPage from './pages/PortfolioPage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';
import { useLocale } from './i18n/LocaleContext';
import { useRoute } from './RouteContext';

const pages = {
  services: ServicesPage,
  service: ServicePage,
  pricing: PricingPage,
  faq: FaqPage,
  about: AboutPage,
  contact: ContactPage,
  portfolio: PortfolioPage,
  privacy: PrivacyPage,
  notFound: NotFoundPage,
};

function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Work />
      <Pricing />
      <Services />
      <div id="studio">
        <Manifesto />
        <Process />
        <About />
      </div>
      <Contact />
    </>
  );
}

export default function App() {
  const { t } = useLocale();
  const route = useRoute();
  const isHome = route.page === 'home';
  const [ready, setReady] = useState(false);
  const onLoaded = useCallback(() => setReady(true), []);
  const Page = pages[route.page];

  // Hidden detail: press G to toggle the 12-column layout grid.
  useEffect(() => {
    const onKey = (event) => {
      const target = event.target;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]')) return;
      if (event.key === 'g' || event.key === 'G') document.documentElement.classList.toggle('show-grid');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <div className="atmosphere" aria-hidden="true">
        <div className="atmosphere__grid">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="atmosphere__grain" />
      </div>
      {/* The intro loader plays on the home page only; inner pages open straight away. */}
      {isHome && <Loader onDone={onLoaded} />}
      <Navbar />
      <main id="main" tabIndex={-1}>
        {isHome ? <Home ready={ready} /> : <Page />}
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
