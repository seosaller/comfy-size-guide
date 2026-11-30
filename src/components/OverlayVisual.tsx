import ScaledMattressIllustration from "@/components/ScaledMattressIllustration";
import { mattressSizes } from "@/data/mattressSizes";
import { useState, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface OverlayVisualProps {
  selectedSize?: string;
  onSelectSize?: (id: string) => void;
  interactive?: boolean;
}

const OverlayVisual = ({
  selectedSize,
  onSelectSize,
  interactive = true,
}: OverlayVisualProps) => {
  const [hoveredSize, setHoveredSize] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Get current index for swipe navigation
  const currentIndex = mattressSizes.findIndex((s) => s.id === selectedSize);

  const handleSwipe = useCallback(() => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50; // minimum swipe distance

    if (Math.abs(diff) < threshold) return;

    if (diff > 0 && currentIndex < mattressSizes.length - 1) {
      // Swipe left - next size
      onSelectSize?.(mattressSizes[currentIndex + 1].id);
    } else if (diff < 0 && currentIndex > 0) {
      // Swipe right - previous size
      onSelectSize?.(mattressSizes[currentIndex - 1].id);
    }

    touchStartX.current = null;
    touchEndX.current = null;
  }, [currentIndex, onSelectSize]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    handleSwipe();
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      onSelectSize?.(mattressSizes[currentIndex - 1].id);
    }
  };

  const goToNext = () => {
    if (currentIndex < mattressSizes.length - 1) {
      onSelectSize?.(mattressSizes[currentIndex + 1].id);
    }
  };

  // Responsive scale - smaller for mobile to fit screen
  const mobileScale = 2.4;
  const desktopScale = 2.2;
  
  const maxLength = Math.max(...mattressSizes.map((s) => s.length));
  const maxWidth = Math.max(...mattressSizes.map((s) => s.width));

  // Sort by area (largest first) so largest is in back
  const sortedSizes = [...mattressSizes].sort(
    (a, b) => b.width * b.length - a.width * a.length
  );

  const activeSize = sortedSizes.find(s => s.id === (selectedSize || hoveredSize));

  return (
    <div className="w-full overflow-hidden">
      {/* Visual overlay - responsive sizing */}
      <div 
        className="relative w-full"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Mobile swipe navigation buttons */}
        <div className="flex items-center justify-between px-2 mb-2 lg:hidden">
          <button
            onClick={goToPrev}
            disabled={currentIndex <= 0}
            className="p-2 rounded-full bg-muted/50 text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
            aria-label="Previous size"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium text-foreground">
            Swipe or tap arrows to compare
          </span>
          <button
            onClick={goToNext}
            disabled={currentIndex >= mattressSizes.length - 1}
            className="p-2 rounded-full bg-muted/50 text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
            aria-label="Next size"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile version - fits screen width */}
        <div
          className="relative mx-auto lg:hidden touch-pan-y"
          style={{
            width: "100%",
            maxWidth: maxWidth * mobileScale + 20,
            height: maxLength * mobileScale + 40,
          }}
        >
          {sortedSizes.map((size, index) => {
            const isSelected = selectedSize === size.id;
            const isHovered = hoveredSize === size.id;

            return (
              <div
                key={size.id}
                className={`absolute bottom-8 left-1/2 rounded-lg border-2 transition-all duration-300 ${
                  interactive ? "cursor-pointer" : ""
                }`}
                style={{
                  width: size.width * mobileScale,
                  height: size.length * mobileScale,
                  transform: `translateX(-50%)`,
                  backgroundColor: isSelected
                    ? `${size.color}25`
                    : isHovered
                    ? `${size.color}15`
                    : `${size.color}08`,
                  borderColor: isSelected || isHovered ? size.color : `${size.color}40`,
                  borderWidth: isSelected ? 3 : 2,
                  zIndex: isSelected ? 20 : isHovered ? 15 : index + 1,
                }}
                onClick={() => interactive && onSelectSize?.(size.id)}
                onMouseEnter={() => setHoveredSize(size.id)}
                onMouseLeave={() => setHoveredSize(null)}
              >
                {isSelected && <ScaledMattressIllustration />}
                {/* Label inside the box for mobile */}
                <div 
                  className="absolute inset-0 flex flex-col items-center justify-center text-center p-1"
                  style={{ 
                    opacity: isSelected || isHovered ? 1 : 0.7,
                    color: size.color 
                  }}
                >
                  <span className="font-bold text-xs leading-tight drop-shadow-sm">{size.name}</span>
                  <span className="text-[10px] font-medium">{size.width} x {size.length}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop version */}
        <div
          className="relative mx-auto hidden lg:block"
          style={{
            width: maxWidth * desktopScale + 20,
            height: maxLength * desktopScale + 20,
          }}
        >
          {sortedSizes.map((size, index) => {
            const isSelected = selectedSize === size.id;
            const isHovered = hoveredSize === size.id;

            return (
              <div
                key={size.id}
                className={`absolute bottom-2 left-1/2 rounded-lg border-2 transition-all duration-300 ${
                  interactive ? "cursor-pointer" : ""
                }`}
                style={{
                  width: size.width * desktopScale,
                  height: size.length * desktopScale,
                  transform: `translateX(-50%)`,
                  backgroundColor: isSelected
                    ? `${size.color}20`
                    : isHovered
                    ? `${size.color}15`
                    : "transparent",
                  borderColor: isSelected || isHovered ? size.color : `${size.color}50`,
                  borderWidth: isSelected ? 3 : 2,
                  zIndex: isSelected ? 20 : isHovered ? 15 : index + 1,
                }}
                onClick={() => interactive && onSelectSize?.(size.id)}
                onMouseEnter={() => setHoveredSize(size.id)}
                onMouseLeave={() => setHoveredSize(null)}
              >
                {isSelected && <ScaledMattressIllustration />}
                {(isSelected || isHovered) && (
                  <div 
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium px-2 py-0.5 rounded"
                    style={{ color: size.color }}
                  >
                    {size.width}" × {size.length}"
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected size info */}
      {activeSize && (
        <div className="mt-6 text-center">
          <p className="font-semibold text-lg text-foreground">
            Selected: {activeSize.name}
          </p>
          <p className="text-muted-foreground">
            {activeSize.width}" × {activeSize.length}" ({activeSize.widthCm} × {activeSize.lengthCm} cm)
          </p>
        </div>
      )}
      
      {/* Compact legend table */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {mattressSizes.map((size) => {
          const isActive = selectedSize === size.id || hoveredSize === size.id;
          return (
            <button
              key={size.id}
              onClick={() => interactive && onSelectSize?.(size.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all ${
                isActive 
                  ? "bg-accent/10 border-accent/30" 
                  : "bg-muted/50 border-border/50 hover:bg-muted"
              }`}
            >
              <div
                className="w-3 h-3 rounded-sm flex-shrink-0"
                style={{ backgroundColor: size.color }}
              />
              <div className="min-w-0 text-left">
                <p className="text-xs font-medium text-foreground truncate">{size.name}</p>
                <p className="text-xs text-muted-foreground">{size.width}" × {size.length}"</p>
              </div>
            </button>
          );
        })}
      </div>
      
      <p className="text-center text-sm text-muted-foreground mt-4">
        Sizes shown to scale. Tap or click to compare.
      </p>
    </div>
  );
};

export default OverlayVisual;
