import { useEffect, useState } from 'react';
import { ChapterMenu, SiteHeader } from './components/SiteHeader';
import { Hero } from './components/Hero';
import { Prologue } from './components/Prologue';
import { SectionGangut } from './components/SectionGangut';
import { SectionGrengam } from './components/SectionGrengam';
import { SectionBalance } from './components/SectionBalance';
import { SectionNystad } from './components/SectionNystad';
import { SectionResults } from './components/SectionResults';
import { Gallery } from './components/Gallery';
import { Quiz } from './components/Quiz';
import { Sources } from './components/Sources';
import { SiteFooter } from './components/SiteFooter';
import { scrollToId } from './lib/scroll';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // If the page was opened with a hash (for example, #nystad-map), wait a
  // moment for fonts and layout to settle and scroll precisely to the anchor.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const t = window.setTimeout(() => scrollToId(decodeURIComponent(hash), false), 350);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-ink-950">
      <a
        href="#prologue"
        className="sr-only z-[100] bg-gold-300 px-4 py-2 font-mono text-xs text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Перейти к содержанию
      </a>
      <SiteHeader onOpenMenu={() => setMenuOpen(true)} />
      <ChapterMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero onOpenMenu={() => setMenuOpen(true)} />
        <Prologue />
        <SectionGangut />
        <SectionGrengam />
        <SectionBalance />
        <SectionNystad />
        <SectionResults />
        <Gallery />
        <Quiz />
        <Sources />
      </main>
      <SiteFooter />
    </div>
  );
}
