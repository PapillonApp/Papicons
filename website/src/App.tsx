import './style.css';
import { useEffect, useMemo, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import CopyModeSelector from './components/CopyModeSelector';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import IconList from './components/IconList';
import SearchInput from './components/SearchInput';
import { icons } from './data/icons';
import { ColorScheme, CopyMode } from './types';
import { normalizeForSearch, tokenizeForSearch } from './utils/search';

export default function App() {
  const [query, setQuery] = useState('');
  const [copyMode, setCopyMode] = useState<CopyMode>('svg');

  const getColorScheme = (): ColorScheme => {
    if (typeof window === 'undefined') return 'auto';
    const storedTheme = window.localStorage.getItem('papicons-theme');
    if (storedTheme === 'dark' || storedTheme === 'light') return storedTheme;
    return 'auto';
  };

  const updateColorScheme = (scheme: ColorScheme) => {
    if (typeof window === 'undefined') return;

    if (scheme === 'auto') document.body.style.colorScheme = 'light dark';
    else document.body.style.colorScheme = scheme;

    window.localStorage.setItem('papicons-theme', scheme);
  };

  const [colorSchema, setColorScheme] = useState<ColorScheme>(getColorScheme());

  useEffect(() => {
    updateColorScheme(colorSchema);
  }, [colorSchema]);

  const filteredIcons = useMemo(() => {
    const normalizedQuery = normalizeForSearch(query);
    const queryTokens = tokenizeForSearch(query);

    if (!normalizedQuery && queryTokens.length === 0) {
      return icons;
    }

    return icons.filter((icon) => {
      const normalizedName = normalizeForSearch(icon.name);

      if (normalizedQuery && normalizedName.includes(normalizedQuery)) {
        return true;
      }

      if (queryTokens.length === 0) {
        return false;
      }

      return queryTokens.every((token) => normalizedName.includes(token));
    });
  }, [query]);

  return (
    <main className="flex justify-center min-h-screen transition-colors">
      <div className="w-full max-w-5xl m-8 md:m-16 gap-2 md:gap-6 flex flex-col">
        <Header colorScheme={colorSchema} setColorScheme={setColorScheme} />
        <Hero />

        <div className="min-h-screen gap-4 flex flex-col">
          <div className="flex items-center gap-4 sticky top-0 z-20 py-5 px-2 bg-linear-to-b from-background">
            <SearchInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery('')}
              numberOfIcons={icons.length}
            />
            <CopyModeSelector mode={copyMode} onChange={setCopyMode} />
          </div>

          <IconList icons={filteredIcons} copyMode={copyMode} />
        </div>

        <Footer />

        <Toaster
          toastOptions={{
            className: '',
            style: {
              borderRadius: '80px',
              fontWeight: '500',
              padding: '6px 12px',
              paddingRight: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            },
          }}
        />
      </div>
    </main>
  );
}
