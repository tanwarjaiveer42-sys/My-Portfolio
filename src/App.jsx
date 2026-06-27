import { useState, useCallback } from 'react';
import Navbar from '@components/layout/Navbar';
import Page from '@components/layout/Page';
import LoadingScreen from '@components/ui/LoadingScreen';
import CustomCursor from '@components/ui/CustomCursor';
import BackToTop from '@components/ui/BackToTop';
import useLenis from '@hooks/useLenis';

/**
 * App
 * Root component. Owns the loading screen lifecycle, initializes
 * Lenis smooth scrolling for the whole app, and renders the global
 * chrome (custom cursor, navbar, back-to-top) around the page content.
 */
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  //useLenis();

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      <CustomCursor />
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <Page />
      </main>
      <BackToTop />
    </>
  );
}
