export default function InfoBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[rgba(139,0,0,0.8)] text-white z-40">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          {/* Scroll Down Prompt */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white/50 flex items-center justify-center">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 text-white"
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
            <span className="font-medium text-xs sm:text-sm">SCROLL DOWN</span>
          </div>

          {/* Property Details */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 text-[10px] xs:text-xs sm:text-sm md:text-base">
            <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2">
              <span className="font-medium whitespace-nowrap">TYPE</span>
              <span className="text-white/90">ADVENTURE THEMED PLOTS</span>
            </div>
            <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2">
              <span className="font-medium whitespace-nowrap">CONFIGURATION</span>
              <span className="text-white/90 whitespace-nowrap">1200 SQ. FT. - 1500 SQ. FT.</span>
            </div>
            <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2">
              <span className="font-medium whitespace-nowrap">PRICE STARTING</span>
              <span className="text-white/90 whitespace-nowrap">88 L*</span>
            </div>
            <div className="flex flex-col xs:flex-row xs:items-center gap-1 xs:gap-2">
              <span className="font-medium whitespace-nowrap">LOCATION</span>
              <span className="text-white/90">DEVANAHALLI (OFF STRR ROAD)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
