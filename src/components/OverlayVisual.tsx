import { mattressSizes } from "@/data/mattressSizes";
import { useState } from "react";
import { Check } from "lucide-react";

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

  const scale = 2.5;
  const maxLength = Math.max(...mattressSizes.map((s) => s.length));

  // Sort by area (largest first) so largest is in back
  const sortedSizes = [...mattressSizes].sort(
    (a, b) => b.width * b.length - a.width * a.length
  );

  return (
    <div className="w-full">
      <div className="relative overflow-x-auto pb-4">
        <div
          className="relative mx-auto"
          style={{
            width: 200 * scale + 40,
            height: maxLength * scale + 60,
          }}
        >
          {sortedSizes.map((size, index) => {
            const isSelected = selectedSize === size.id;
            const isHovered = hoveredSize === size.id;

            return (
              <div
                key={size.id}
                className={`absolute bottom-4 left-1/2 rounded-xl border-2 transition-all duration-300 ${
                  interactive ? "cursor-pointer" : ""
                }`}
                style={{
                  width: size.width * scale,
                  height: size.length * scale,
                  transform: `translateX(-50%)`,
                  backgroundColor: isSelected
                    ? `${size.color}15`
                    : isHovered
                    ? `${size.color}10`
                    : "transparent",
                  borderColor: isSelected ? size.color : isHovered ? size.color : `${size.color}60`,
                  borderWidth: isSelected ? 3 : 2,
                  zIndex: isSelected ? 20 : isHovered ? 15 : index + 1,
                }}
                onClick={() => interactive && onSelectSize?.(size.id)}
                onMouseEnter={() => setHoveredSize(size.id)}
                onMouseLeave={() => setHoveredSize(null)}
              >
                {(isSelected || isHovered) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="px-4 py-3 rounded-lg bg-card/95 backdrop-blur-sm shadow-medium text-center"
                    >
                      <div className="flex items-center gap-2 justify-center">
                        <span className="font-semibold text-foreground text-lg">{size.name}</span>
                        {isSelected && <Check className="w-5 h-5 text-accent" />}
                      </div>
                      <span className="text-sm text-muted-foreground">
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
      <p className="text-center text-sm text-muted-foreground">
        Sizes shown to scale. Click to select.
      </p>
    </div>
  );
};

export default OverlayVisual;
