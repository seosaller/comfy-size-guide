import { mattressSizes, MattressSize } from "@/data/mattressSizes";
import { useState } from "react";
import { Check } from "lucide-react";

interface MattressVisualProps {
  selectedSize?: string;
  onSelectSize?: (id: string) => void;
  showLabels?: boolean;
  interactive?: boolean;
}

const MattressVisual = ({
  selectedSize,
  onSelectSize,
  showLabels = true,
  interactive = true,
}: MattressVisualProps) => {
  const [hoveredSize, setHoveredSize] = useState<string | null>(null);

  // Scale factor to fit mattresses in view (1 inch = X pixels)
  const scale = 2.5;

  const maxWidth = Math.max(...mattressSizes.map((s) => s.width));
  const maxLength = Math.max(...mattressSizes.map((s) => s.length));

  return (
    <div className="relative w-full overflow-x-auto pb-4">
      <div
        className="relative mx-auto"
        style={{
          width: maxWidth * scale + 40,
          height: maxLength * scale + 60,
        }}
      >
        {mattressSizes.map((size, index) => {
          const isSelected = selectedSize === size.id;
          const isHovered = hoveredSize === size.id;

          return (
            <div
              key={size.id}
              className={`absolute bottom-0 left-1/2 transition-all duration-300 rounded-lg border-2 ${
                interactive ? "cursor-pointer" : ""
              } ${
                isSelected
                  ? "border-accent shadow-glow z-20"
                  : isHovered
                  ? "border-accent/50 z-10"
                  : "border-border/50"
              }`}
              style={{
                width: size.width * scale,
                height: size.length * scale,
                transform: `translateX(-50%)`,
                backgroundColor: isSelected
                  ? `${size.color}40`
                  : isHovered
                  ? `${size.color}25`
                  : `${size.color}15`,
                zIndex: isSelected ? 20 : isHovered ? 10 : mattressSizes.length - index,
              }}
              onClick={() => interactive && onSelectSize?.(size.id)}
              onMouseEnter={() => setHoveredSize(size.id)}
              onMouseLeave={() => setHoveredSize(null)}
            >
              {showLabels && (isSelected || isHovered) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className={`px-3 py-2 rounded-lg bg-card/95 backdrop-blur-sm shadow-medium text-center transition-all duration-200 ${
                      isSelected ? "scale-100" : "scale-95"
                    }`}
                  >
                    <div className="flex items-center gap-2 justify-center">
                      <span className="font-semibold text-foreground">{size.name}</span>
                      {isSelected && <Check className="w-4 h-4 text-accent" />}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {size.width}" × {size.length}"
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MattressVisual;
