// Exact-artwork hero illustration (original approved asset + Framer Motion system)
export { AxelHero, default } from './AxelHero';
export type { AxelHeroProps } from './AxelHero';
export { AxelMotionController, useAxelHeroState } from './AxelMotionController';
export type { AxelMotionControllerProps } from './AxelMotionController';
export {
  AxelAmbientGlow,
  AxelTypingOverlay,
  AxelThinkingOverlay,
  AxelLearningOverlay,
  AxelCelebratingOverlay,
  AxelPointingOverlay,
} from './AxelDecorations';
export { InteractiveAxel } from './InteractiveAxel';
export type { InteractiveAxelProps } from './InteractiveAxel';
export {
  AXEL_HERO_ASPECT,
  AXEL_HERO_STATE_MOTION,
  STATE_SPRING as HERO_STATE_SPRING,
  IDLE_FLOAT,
  ENTRANCE_HERO,
} from './axelHeroVariants';
export type { AxelHeroState, AxelHeroStateMotion } from './axelHeroVariants';

// Re-exports from axelVariants
export {
  AXEL_COLORS,
  AXEL_STATE_CONFIG,
  ENTRANCE,
  IDLE_MOTION,
  STATE_SPRING,
} from './axelVariants';
export type {
  AxelState,
  AxelStateConfig,
  AxelArmsPose,
  AxelEyesPose,
  AxelMouthPose,
  AxelBrowsPose,
} from './axelVariants';

// Legacy / Secondary SVG subcomponents (retained for backward compatibility)
export { Axel, AXEL_ASPECT } from './Axel';
export type { AxelProps } from './Axel';
export { AxelController, useAxelState } from './AxelController';
export type { AxelControllerProps } from './AxelController';
export { AxelSVG } from './AxelSVG';
export type { AxelSVGProps } from './AxelSVG';
export { AxelHead } from './AxelHead';
export { AxelFaceBase, AxelEyes, AxelEyebrows, AxelMouth } from './AxelFace';
export { AxelHairBack, AxelHairFront } from './AxelHair';
export { AxelTorso, AxelBackpackBody, AxelBackpackStraps } from './AxelBody';
export { AxelArms } from './AxelArms';
export { AxelBooks, AxelLaptopDevice, AxelMug, AxelDeskLine } from './AxelLaptop';
export { AxelBackgroundBlob, AxelRays, AxelCrown, AxelRocket, AxelStars, AxelQuestionMark } from './AxelDoodles';
