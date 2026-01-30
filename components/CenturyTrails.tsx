'use client';

import Image from 'next/image';

export default function CenturyTrails() {
  return (
    <section className="relative bg-white w-full py-16 md:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        {/* Century Trails Logo/Title - Centered */}
        <div className="flex items-center justify-center mb-12 md:mb-16">
          <Image
            src="/secondsection.png"
            alt="Century Trails Logo"
            width={300}
            height={112}
            className="w-auto h-auto max-w-[280px] md:max-w-[320px] object-contain"
            priority
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Side - Text and Download */}
          <div className="space-y-8">
            {/* Download Icon and Text */}
            <div className="flex items-start gap-4 md:gap-5">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#8b4513] flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-8 h-8 md:w-10 md:h-10 text-[#8b4513]"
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
              <div className="flex-1 pt-2">
                <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
                  When adventure rushes in the veins, find your trails. Like a pilot soaring from the runway, ascend to a world of exhilarating escapades. Seek the adventure brewing inside you at a thrilling and highly rewarding plotted development in Bidalur, Devanahalli. Life here is an off-road journey. Enjoy every bump and dip in the adrenaline-packed life through lush landscapes and clear skies with the majestic Nandi Hills in the background. Adventure becomes life at Century Trails.
                </p>
              </div>
            </div>

            {/* Download Brochure Button */}
            <div className="pt-2">
              <button className="flex items-center gap-2 border-2 border-gray-400 bg-white text-gray-800 px-4 py-2 text-xs md:text-sm font-medium transition-all duration-200 hover:bg-gray-50">
                DOWNLOAD BROCHURE
                <svg
                  className="w-5 h-5"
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
              </button>
            </div>
          </div>

          {/* Right Side - Image Collage */}
          <div className="relative w-full">
            {/* Background with subtle pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-50 rounded-lg -z-10"></div>
            
            {/* Three Circular Images */}
            <div className="relative grid grid-cols-3 gap-3 md:gap-4 lg:gap-6 p-4 md:p-6">
              {/* Image 1 - Mountain Biking */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center">
                  <div className="text-white text-center p-2">
                    <p className="text-[10px] md:text-xs font-semibold">MOUNTAIN BIKING</p>
                  </div>
                </div>
              </div>

              {/* Image 2 - Trekking */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                  <div className="text-white text-center p-2">
                    <p className="text-[10px] md:text-xs font-semibold">TREKKING</p>
                  </div>
                </div>
              </div>

              {/* Image 3 - Running */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                  <div className="text-white text-center p-2">
                    <p className="text-[10px] md:text-xs font-semibold">RUNNING</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
