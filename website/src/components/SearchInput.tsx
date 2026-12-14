import { AnimatePresence, motion } from 'motion/react';
import { Papicons } from '@getpapillon/papicons';
import { ChangeEvent, useEffect, useRef } from 'react';

type SearchInputProps = {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
  numberOfIcons?: number;
};

export default function SearchInput({
  value,
  onChange,
  onClear,
  numberOfIcons = 1,
}: SearchInputProps) {
  const isMac = navigator.userAgent.includes('Mac OS X');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey) && inputRef.current) {
        inputRef.current.focus();
        const target =
          inputRef.current.getBoundingClientRect().top +
          window.pageYOffset -
          20;
        window.scrollTo({
          top: target,
          behavior: 'smooth',
        });
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex items-center gap-4 bg-card border border-card-border rounded-full transition-all mb-6 md:mb-0 px-5 w-full outline-3 outline-offset-1 outline-papicons-blue/0 focus-within:outline-papicons-blue focus-within:outline-offset-3 transition-all">
      <div className="w-6 opacity-60 dark:opacity-70">
        <Papicons name="search" size={28} />
      </div>

      <input
        ref={inputRef}
        type="search"
        placeholder={`Search for ${numberOfIcons} icons...`}
        value={value}
        onChange={onChange}
        className="w-full h-15 text-xl bg-transparent focus:outline-none font-medium placeholder:text"
      />

      <AnimatePresence mode="popLayout" initial={false}>
        {value.length > 0 ? (
          <motion.div
            key={'clear-button'}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <motion.button
              type="button"
              onClick={onClear}
              className="p-2 rounded-full hover:bg-text/10 transition-all"
              aria-label="Clear search input"
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Papicons name="cross" />
            </motion.button>
          </motion.div>
        ) : (
          <motion.kbd
            key={'keyboard-shortcut'}
            className="text-nowrap text-m font-family[inherit] font-medium px-3 py-1 rounded-full text-text/50 bg-text/5 mr-[-4px]"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            {`${isMac ? '⌘' : 'Ctrl'} + k`}
          </motion.kbd>
        )}
      </AnimatePresence>
    </div>
  );
}
