import PapiconsLogotype from '../icons/PapiconsLogotype';
import PapiconsPackageJSON from '../../../package.json';
import { Papicons } from '@getpapillon/papicons';
import { ColorScheme } from '../types';

const links = [
  { href: 'https://papillon.bzh', label: 'App' },
  { href: 'https://docs.papillon.bzh/papicons', label: 'Docs' },
  { href: 'https://github.com/PapillonApp/Papicons', label: 'GitHub' },
];

export default function Header({
  colorScheme,
  setColorScheme,
}: {
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
}) {
  const getCurrentColorScheme = (): 'light' | 'dark' => {
    if (colorScheme === 'light' || colorScheme === 'dark') return colorScheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  };

  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 md:gap-12 self-start w-full">
      <div className="flex items-start gap-2">
        <PapiconsLogotype className="w-42" />
        <p className="text-sm opacity-50">v{PapiconsPackageJSON.version}</p>
        <p className="text-sm text-blue-700 font-bold -ml-1">beta</p>
      </div>

      <ul className="flex items-center md:justify-end gap-6 md:gap-8 text-lg">
        {links.map((link) => (
          <li
            key={link.href}
            className="font-medium text-link hover:text-link-highlight"
          >
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
        <li
          onClick={(e) => {
            if (e.shiftKey) setColorScheme('auto');
            else
              setColorScheme(
                getCurrentColorScheme() === 'light' ? 'dark' : 'light'
              );
          }}
          className="cursor-pointer text-link hover:text-link-highlight"
        >
          <Papicons
            name={
              colorScheme === 'auto'
                ? 'ColorTheme'
                : colorScheme === 'dark'
                  ? 'moon'
                  : 'sun'
            }
            size={24}
          />
        </li>
      </ul>
    </div>
  );
}
