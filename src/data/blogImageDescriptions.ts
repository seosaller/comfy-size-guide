const descriptions: Record<string, string> = {
  "/images/king-on-cal-king-frame-cover.svg": "Two beds on wood and steel frames, with nominal U.S. mattress sizes labeled standard king 76 by 80 inches and California king 72 by 84 inches.",
  "/images/queen-headboard-king-bed-cover.svg": "King bed with a visibly narrower headboard; labels compare nominal queen and king mattress widths of 60 and 76 inches and distinguish panel width from mounting fit. Illustration, not to scale.",
  "/images/twin-foundations-king-comparison.svg": "King bed with two foundation sections; labels compare two regular twin footprints at 76 × 75 inches with two Twin XLs at 76 × 80 inches. Illustration, not to scale.",
  "/images/king-slat-spacing-cover.svg": "Exposed wooden slats and center rail inside a king bed frame, illustrating where to check the clear gaps and support. Illustration, not to scale.",
  "/images/sheet-depth-topper-cover.svg": "Bed with a mattress and topper; the labeled example adds 12 inches and 3 inches to make a 15-inch fitted-sheet stack. Illustration, not to scale.",
  "/images/king-rug-orientation-cover.svg": "King bed on a rectangular rug, with side-reveal calculations for the two orientations of an 8 × 10-foot rug. Illustration, not to scale.",
  "/images/cal-king-sheet-fit-cover.svg": "King and California king beds, with nominal mattress dimensions of 76 × 80 and 72 × 84 inches. Illustration, not to scale.",
  "/images/adjustable-base-frame-fit-cover.svg": "Raised adjustable mattress base inside a bed frame; labels identify the narrowest opening and model compatibility checks. Illustration, not to scale.",
  "/images/underbed-storage-fit-cover.svg": "Storage box pulled partly from beneath a bed, illustrating clearance and the complete pull-out path. Illustration, not to scale.",
  "/images/king-bed-12-by-12-bedroom-cover.svg": "King bed in a square bedroom; labels identify a 12 × 12-foot room and a nominal 76 × 80-inch mattress. Illustration, not to scale.",
  "/images/does-split-king-save-room-space-cover.svg": "Standard and split king beds side by side, both with a nominal 76 × 80-inch mattress footprint. Illustration, not to scale.",
  "/images/king-comforter-washer-cover.svg": "Open front-loading washer beside a bulky folded comforter, with care-label, loading and drying checks. Illustration, not to scale.",
  "/images/replacement-mattress-frame-cover.svg": "Empty wooden bed frame and a replacement mattress, illustrating inside fit versus outside room footprint. Illustration, not to scale.",
  "/images/king-mattress-handles-cover.svg": "Stitched side handles on a quilted king mattress; labels advise checking their intended use for the exact model. Illustration, not to scale.",
  "/images/twin-xl-split-cal-sheet-cover.svg": "Split California king bed with two separate fitted sheets; labels compare a 36 × 84-inch half with a 38 × 80-inch Twin XL. Illustration, not to scale.",
  "/images/protector-topper-cover.svg": "Mattress protector and fitted sheet peeled back to reveal a topper and mattress underneath. Illustration, not to scale.",
  "/images/queen-topper-king-cover.svg": "King bed with a narrower queen topper; labels compare 60 × 80 and 76 × 80-inch footprints and an 8-inch uncovered strip per side. Illustration, not to scale.",
  "/images/dresser-bed-clearance-cover.svg": "Open dresser drawer opposite a bed, with the example calculation 40-inch gap minus 18-inch projection equals 22 inches remaining. Illustration, not to scale.",
  "/images/bed-skirt-drop-cover.svg": "King bed with a pleated skirt, showing the attachment level below the mattress and the gap near the floor. Illustration, not to scale.",
  "/images/standard-pillow-king-case-cover.svg": "Standard pillow partly inside a longer king pillowcase, showing empty fabric at the case opening. Illustration, not to scale.",
  "/images/king-mattress-moving-cover.svg": "Upright bagged mattress beside a stair landing and doorway, illustrating delivery-route checks without folding. Illustration, not to scale.",
  "/images/nightstand-measure-cover.svg": "Oak nightstand beside a made bed, illustrating the relationship between tabletop and finished mattress-top height. Illustration, not to scale.",
  "/images/headboard-height-cover.svg": "Tall upholstered headboard above a mattress and pillows; the labeled height example is 50 minus 28 equals 22 inches. Illustration, not to scale.",
  "/images/king-duvet-cover-insert-fit-cover.svg": "King duvet with an open cover corner showing the insert; labels give a 106 × 90-inch cover example and pairing checks. Illustration, not to scale.",
  "/images/split-king-fitted-sheets.svg": "Split king adjustable bed with separate fitted sheets on two Twin XL mattresses, each nominally 38 × 80 inches. Illustration, not to scale.",
  "/images/10x12-bedroom-bed-size-cover.svg": "Queen bed and furniture in a compact bedroom; labels state 10 × 12 feet, 120 × 144 inches and 120 square feet. Illustration, not to scale.",
  "/images/king-bed-adult-sleeping-space-cover.svg": "King bed with two pillow positions and labels showing a nominal 76 × 80-inch mattress and two equal 38-inch sleeping widths. Illustration, not to scale."
};
export const blogImageAlt = (src: string, fallback: string) => {
  try { return descriptions[new URL(src, "https://www.kingsizebeddimensions.com").pathname] || fallback; }
  catch { return fallback; }
};
