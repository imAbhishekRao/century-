'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMobileMenuOpen && !target.closest('nav')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[rgba(139,0,0,0.8)]'
          : 'bg-[rgba(139,0,0,0.5)]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-16 sm:h-20 lg:h-24">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 ml-2 sm:ml-3">
            <Image
              src="/image copy.png"
              alt="Century Real Estate Logo"
              width={120}
              height={48}
              className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
              priority
            />
          </div>

          {/* Navigation Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-white px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap hover:underline">
              ABOUT US
            </button>
            <button className="text-white px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap hover:underline">
              RESIDENTIAL
            </button>
            <button className="text-white px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap hover:underline">
              COMMERCIAL
            </button>
            <button className="text-white px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap hover:underline">
              ENQUIRE
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/20 py-4">
            <div className="flex flex-col space-y-4 px-6 sm:px-8 md:px-10 lg:px-12">
              {/* Mobile Navigation Buttons */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white px-4 py-2 text-xs font-medium transition-all duration-200 text-left hover:underline"
              >
                ABOUT US
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white px-4 py-2 text-xs font-medium transition-all duration-200 text-left hover:underline"
              >
                RESIDENTIAL
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white px-4 py-2 text-xs font-medium transition-all duration-200 text-left hover:underline"
              >
                COMMERCIAL
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white px-4 py-2 text-xs font-medium transition-all duration-200 hover:underline"
              >
                ENQUIRE
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
