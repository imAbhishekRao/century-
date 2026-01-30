'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/image.png"
          alt="Adventure themed plots"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Scroll Down Icon - Left Side */}
      <div className="absolute left-4 sm:left-6 md:left-8 bottom-20 sm:bottom-24 md:bottom-32 z-10">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/50 flex items-center justify-center animate-bounce">
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-6 lg:px-16">
        {/* Bottom Left Call to Action */}
        <div className="absolute bottom-20 sm:bottom-24 md:bottom-32 left-4 sm:left-6 lg:left-16 max-w-xs sm:max-w-sm md:max-w-md">
          <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
            Plots packed with thrills overlooking Nandi Hills
          </p>
        </div>
      </div>
    </section>
  );
}
