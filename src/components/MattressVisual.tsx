import { mattressSizes } from "@/data/mattressSizes";
interface MattressVisualProps { selectedSize?: string; onSelectSize?: (id: string) => void; interactive?: boolean; }
const MattressVisual = ({ selectedSize, onSelectSize, interactive = true }: MattressVisualProps) => (
  <div className="w-full">
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {mattressSizes.map((size) => (
        <button key={size.id} type="button" disabled={!interactive} aria-pressed={selectedSize === size.id}
          onClick={() => onSelectSize?.(size.id)}
          className={`rounded-xl border-2 bg-[#faf6ee] p-2 text-center transition-colors ${selectedSize === size.id ? "border-accent ring-2 ring-accent/20" : "border-border hover:border-accent/50"}`}>
          <img src={`/images/us-${size.id}-bed-art.svg`} alt={`${size.name} bed illustration`} width={800} height={800} loading="lazy" className="w-full h-auto" />
          <span className="block text-sm font-semibold text-foreground">{size.name}</span>
          <span className="block text-xs text-muted-foreground">{size.width} × {size.length} in</span>
          <span className="block text-xs text-muted-foreground">{size.widthCm} × {size.lengthCm} cm</span>
        </button>
      ))}
    </div>
    <p className="mt-3 text-center text-xs text-muted-foreground">Nominal U.S. mattress sizes, width × length. Illustrations are not to scale; use the comparison tool for scaled dimensions.</p>
  </div>
);
export default MattressVisual;
