import { mattressSizes } from "@/data/mattressSizes";
import { useState } from "react";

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

  const scale = 2.2;
  const maxLength = Math.max(...mattressSizes.map((s) => s.length));
  const maxWidth = Math.max(...mattressSizes.map((s) => s.width));

  // Sort by area (largest first) so largest is in back
  const sortedSizes = [...mattressSizes].sort(
    (a, b) => b.width * b.length - a.width * a.length
  );

  return (
    <div className="w-full">
      <div className="flex gap-6 items-start">
        {/* Labels on left side */}
        <div className="flex flex-col gap-2 pt-4 min-w-[120px]">
          {sortedSizes.map((size) => {
            const isSelected = selectedSize === size.id;
            const isHovered = hoveredSize === size.id;
            
            return (
              <button
                key={size.id}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-left transition-all text-sm ${
                  interactive ? "cursor-pointer hover:bg-muted" : ""
                } ${isSelected || isHovered ? "bg-muted" : ""}`}
                onClick={() => interactive && onSelectSize?.(size.id)}
                onMouseEnter={() => setHoveredSize(size.id)}
                onMouseLeave={() => setHoveredSize(null)}
              >
                <div
                  className="w-4 h-4 rounded-sm border-2 flex-shrink-0"
                  style={{
                    backgroundColor: isSelected ? `${size.color}30` : "transparent",
                    borderColor: size.color,
                  }}
                />
                <span className="font-medium text-foreground">{size.name}</span>
              </button>
            );
          })}
        </div>

        {/* Visual overlay */}
        <div className="relative flex-1 overflow-x-auto pb-4">
          <div
            className="relative mx-auto"
            style={{
              width: maxWidth * scale + 20,
              height: maxLength * scale + 20,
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
                    width: size.width * scale,
                    height: size.length * scale,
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
                  {/* Show dimensions on hover/select */}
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
      </div>
      
      {/* Compact legend table */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {mattressSizes.map((size) => (
          <div
            key={size.id}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 border border-border/50"
          >
            <div
              className="w-3 h-3 rounded-sm flex-shrink-0"
              style={{ backgroundColor: size.color }}
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground truncate">{size.name}</p>
              <p className="text-xs text-muted-foreground">{size.width}" × {size.length}"</p>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-center text-sm text-muted-foreground mt-4">
        Sizes shown to scale. Hover or click to compare.
      </p>
    </div>
  );
};

export default OverlayVisual;
