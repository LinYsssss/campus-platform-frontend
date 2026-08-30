// Demo fixture: the nav chooses a compact layout at the mobile breakpoint.
export function navMode(width) {
  return width < 768 ? "compact" : "full";
}
