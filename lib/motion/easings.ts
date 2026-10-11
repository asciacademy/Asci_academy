/**
 * Centralized Motion Easings for ASCI Academy
 * Hand-tuned Bézier curves providing Apple-level restraint and editorial punch.
 */

export const EASINGS = {
  // Editorial entrance: fast acceleration, elegant gentle landing
  editorial: "power4.out",
  editorialSmooth: "power3.out",
  
  // Kinetic text reveals: punchy mask reveal
  textMask: "power3.inOut",
  
  // Mechanical/Brutalist actions: snappy snap-to-grid feel
  snappy: "power2.out",
  
  // Physical micro-interactions: quick spring without oscillation
  magnetic: "power2.out",
  
  // Scrub animations: linear for direct 1:1 scroll tie
  scrub: "none",
  
  // Smooth deceleration curves
  glide: "expo.out",
} as const
