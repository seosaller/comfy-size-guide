import { MattressSize } from "@/data/mattressSizes";

interface BedVisualProps {
  size: MattressSize;
}

const BedVisual = ({ size }: BedVisualProps) => {
  // Responsive scale: smaller on mobile
  const scale = typeof window !== "undefined" && window.innerWidth < 640 ? 1.8 : 2.8;
  const width = size.width * scale;
  const height = size.length * scale;

  return (
    <div className="flex flex-col items-center overflow-visible">
      {/* Bed Frame */}
      <div 
        className="relative rounded-xl border-4 border-foreground/20 bg-gradient-to-b from-card to-secondary/30 shadow-lg"
        style={{
          width: Math.min(width + 24, 340),
          height: Math.min(height + 40, 340),
        }}
      >
        {/* Headboard */}
        <div 
          className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-t-xl bg-foreground/15"
          style={{
            width: Math.min(width + 16, 332),
            height: 16,
          }}
        />
        
        {/* Mattress */}
        <div 
          className="absolute top-6 left-1/2 -translate-x-1/2 rounded-lg shadow-inner"
          style={{
            width: Math.min(width, 316),
            height: Math.min(height, 300),
            backgroundColor: `${size.color}30`,
            border: `3px solid ${size.color}`,
          }}
        >
          {/* Pillow(s) */}
          <div className="absolute top-2 sm:top-3 left-1/2 -translate-x-1/2 flex gap-1 sm:gap-2">
            {size.width >= 60 ? (
              <>
                <div 
                  className="rounded-lg bg-card border border-border shadow-sm"
                  style={{ width: Math.min(width, 316) * 0.35, height: 22 }}
                />
                <div 
                  className="rounded-lg bg-card border border-border shadow-sm"
                  style={{ width: Math.min(width, 316) * 0.35, height: 22 }}
                />
              </>
            ) : (
              <div 
                className="rounded-lg bg-card border border-border shadow-sm"
                style={{ width: Math.min(width, 316) * 0.6, height: 20 }}
              />
            )}
          </div>

          {/* Dimension Labels - positioned inside on mobile */}
          <div className="absolute -left-12 sm:-left-16 top-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-px bg-accent absolute" style={{ height: Math.min(height, 300) }} />
            <span className="bg-card px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-xs sm:text-sm font-semibold text-foreground z-10 whitespace-nowrap">
              {size.length}"
            </span>
          </div>
          
          <div className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-1/2 flex items-center">
            <div className="h-px bg-accent absolute" style={{ width: Math.min(width, 316) }} />
            <span className="bg-card px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-xs sm:text-sm font-semibold text-foreground z-10 whitespace-nowrap">
              {size.width}"
            </span>
          </div>
        </div>
      </div>

      {/* Size Label */}
      <div className="mt-12 sm:mt-14 text-center">
        <p className="text-base sm:text-lg font-semibold text-foreground">{size.name}</p>
        <p className="text-sm text-muted-foreground">
          {size.width}" × {size.length}" ({size.widthCm} × {size.lengthCm} cm)
        </p>
      </div>
    </div>
  );
};

export default BedVisual;
