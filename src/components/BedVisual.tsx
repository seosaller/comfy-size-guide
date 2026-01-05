import { MattressSize } from "@/data/mattressSizes";

interface BedVisualProps {
  size: MattressSize;
}

const BedVisual = ({ size }: BedVisualProps) => {
  // Scale for visual representation
  const scale = 2.8;
  const width = size.width * scale;
  const height = size.length * scale;

  return (
    <div className="flex flex-col items-center">
      {/* Bed Frame */}
      <div 
        className="relative rounded-xl border-4 border-foreground/20 bg-gradient-to-b from-card to-secondary/30 shadow-lg"
        style={{
          width: width + 24,
          height: height + 40,
        }}
      >
        {/* Headboard */}
        <div 
          className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-t-xl bg-foreground/15"
          style={{
            width: width + 16,
            height: 20,
          }}
        />
        
        {/* Mattress */}
        <div 
          className="absolute top-6 left-1/2 -translate-x-1/2 rounded-lg shadow-inner"
          style={{
            width: width,
            height: height,
            backgroundColor: `${size.color}30`,
            border: `3px solid ${size.color}`,
          }}
        >
          {/* Pillow(s) */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-2">
            {size.width >= 60 ? (
              <>
                <div 
                  className="rounded-lg bg-card border border-border shadow-sm"
                  style={{ width: width * 0.35, height: 28 }}
                />
                <div 
                  className="rounded-lg bg-card border border-border shadow-sm"
                  style={{ width: width * 0.35, height: 28 }}
                />
              </>
            ) : (
              <div 
                className="rounded-lg bg-card border border-border shadow-sm"
                style={{ width: width * 0.6, height: 24 }}
              />
            )}
          </div>

          {/* Dimension Labels */}
          <div className="absolute -left-16 top-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-px h-full bg-accent absolute" style={{ height: height }} />
            <span className="bg-card px-2 py-1 rounded text-sm font-semibold text-foreground z-10">
              {size.length}"
            </span>
          </div>
          
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center">
            <div className="h-px bg-accent absolute" style={{ width: width }} />
            <span className="bg-card px-2 py-1 rounded text-sm font-semibold text-foreground z-10">
              {size.width}"
            </span>
          </div>
        </div>
      </div>

      {/* Size Label */}
      <div className="mt-14 text-center">
        <p className="text-lg font-semibold text-foreground">{size.name}</p>
        <p className="text-muted-foreground">
          {size.width}" × {size.length}" ({size.widthCm} × {size.lengthCm} cm)
        </p>
      </div>
    </div>
  );
};

export default BedVisual;
