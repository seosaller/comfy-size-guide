export interface MattressSize {
  id: string;
  name: string;
  width: number; // in inches
  length: number; // in inches
  widthCm: number;
  lengthCm: number;
  description: string;
  bestFor: string[];
  color: string;
}

export const mattressSizes: MattressSize[] = [
  {
    id: "twin",
    name: "Twin",
    width: 38,
    length: 75,
    widthCm: 97,
    lengthCm: 191,
    description: "Perfect for children, teens, or single adults in smaller spaces.",
    bestFor: ["Children", "Teens", "Small rooms", "Bunk beds", "Daybeds"],
    color: "hsl(200, 70%, 60%)",
  },
  {
    id: "twin-xl",
    name: "Twin XL",
    width: 38,
    length: 80,
    widthCm: 97,
    lengthCm: 203,
    description: "Extra length for taller individuals. Standard dorm room size.",
    bestFor: ["Tall teens", "College dorms", "Adjustable beds", "Narrow rooms"],
    color: "hsl(220, 70%, 55%)",
  },
  {
    id: "full",
    name: "Full/Double",
    width: 54,
    length: 75,
    widthCm: 137,
    lengthCm: 191,
    description: "Great for single sleepers who want more room to stretch.",
    bestFor: ["Single adults", "Guest rooms", "Teens upgrading", "Smaller bedrooms"],
    color: "hsl(150, 60%, 45%)",
  },
  {
    id: "queen",
    name: "Queen",
    width: 60,
    length: 80,
    widthCm: 152,
    lengthCm: 203,
    description: "Most popular size. Perfect balance of space and room fit.",
    bestFor: ["Couples", "Single adults who like space", "Master bedrooms", "Guest rooms"],
    color: "hsl(280, 60%, 55%)",
  },
  {
    id: "king",
    name: "King",
    width: 76,
    length: 80,
    widthCm: 193,
    lengthCm: 203,
    description: "Maximum sleeping space for couples. Like two Twin XLs side by side.",
    bestFor: ["Couples with pets", "Co-sleeping families", "Large master bedrooms", "Those who need space"],
    color: "hsl(32, 80%, 55%)",
  },
  {
    id: "california-king",
    name: "California King",
    width: 72,
    length: 84,
    widthCm: 183,
    lengthCm: 213,
    description: "Extra length for very tall sleepers. Slightly narrower than King.",
    bestFor: ["Very tall individuals", "Narrow but long rooms", "Couples where one is tall"],
    color: "hsl(350, 70%, 55%)",
  },
];

export const getMattressSizeById = (id: string): MattressSize | undefined => {
  return mattressSizes.find((size) => size.id === id);
};
