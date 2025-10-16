'use client';

import { useTheme } from '../components/ThemeProvider';
import { Palette } from 'lucide-react';

const themes = [
  { id: 'default' as const, name: 'Magical Default', description: 'Gradient blue to purple with silver accents' },
  { id: 'celo' as const, name: 'Celo', description: 'Black background with yellow accents' },
  { id: 'solana' as const, name: 'Solana', description: 'Dark purple with magenta accents' },
  { id: 'base' as const, name: 'Base', description: 'Dark blue with Base blue accents' },
  { id: 'coinbase' as const, name: 'Coinbase', description: 'Navy with Coinbase blue accents' },
];

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-accent/20 p-4 rounded-full mb-4">
            <Palette className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Theme Preview</h1>
          <p className="text-muted">Choose your preferred theme</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`
                p-6 rounded-theme border-2 transition-all duration-200 text-left
                ${theme === t.id 
                  ? 'border-accent bg-accent/10 scale-105' 
                  : 'border-white/20 bg-white/5 hover:border-accent/50'
                }
              `}
            >
              <h3 className="text-xl font-bold mb-2">{t.name}</h3>
              <p className="text-sm text-muted">{t.description}</p>
              {theme === t.id && (
                <div className="mt-4 text-sm font-semibold text-accent">
                  ✓ Active
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-theme p-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-4">Preview Components</h2>
          
          <div className="space-y-4">
            <button className="w-full bg-accent hover:bg-accent-hover text-bg font-semibold py-3 px-6 rounded-theme transition-all duration-200">
              Primary Button
            </button>
            
            <button className="w-full border-2 border-accent/50 hover:border-accent text-accent font-semibold py-3 px-6 rounded-theme transition-all duration-200">
              Secondary Button
            </button>
            
            <div className="p-4 bg-white/5 rounded-theme border border-white/10">
              <p className="text-muted">This is a card component with the current theme applied.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
