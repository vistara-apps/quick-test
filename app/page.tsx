'use client';

import { Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white/10 backdrop-blur-sm rounded-theme p-8 shadow-2xl border border-white/20">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-accent/20 p-4 rounded-full">
              <Sparkles className="w-12 h-12 text-accent" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">
            Test Mini App
          </h1>
          
          <p className="text-center text-muted mb-8">
            A magical Base Mini App with shimmering silver accents and elegant design.
          </p>
          
          <div className="space-y-4">
            <button className="w-full bg-accent hover:bg-accent-hover text-bg font-semibold py-3 px-6 rounded-theme transition-all duration-200 transform hover:scale-105">
              Get Started
            </button>
            
            <button className="w-full border-2 border-accent/50 hover:border-accent text-accent font-semibold py-3 px-6 rounded-theme transition-all duration-200">
              Learn More
            </button>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-sm text-center text-muted">
              Built with Next.js 15 + OnchainKit
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
