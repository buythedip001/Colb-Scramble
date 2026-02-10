// Replace this URL with the link to your uploaded honey/bee background image
// Current: Local image from img folder
export const BACKGROUND_IMAGE_URL = './img/colb.png';

// Replace this URL with the link to your Colb Finance logo
// Current: A generated placeholder logo with Colb colors
export const LOGO_PLACEHOLDER_URL = './img/colb_logo.png';

export const GAME_DURATION = 60; // seconds (Default)
export const HINT_COST = 5; // points deduction
export const SKIP_COST = 10; // points deduction
export const CORRECT_POINTS = 20;

export const INITIAL_WORDS: string[] = [
  'YIELD',
  'HONEY',
  'HIVE',
  'STAKING',
  'FINANCE',
  'CRYPTO',
  'WALLET',
  'TOKEN',
  'REWARD',
  'ASSET',
  'BLOCKCHAIN',
  'LIQUIDITY',
  'DECENTRALIZED',
  'COLB',
  'SWARM',
  'NECTAR',
  'POLLEN',
  'QUEEN',
  'WORKER',
  'BITCOIN'
];

export const DIFFICULTY_SETTINGS = {
  EASY: {
    label: 'Easy',
    duration: 90,
    description: '90s • Simple Words',
    promptModifier: 'simple, basic, widely known, beginner-friendly',
    pointsMultiplier: 0.8
  },
  MEDIUM: {
    label: 'Medium',
    duration: 60,
    description: '60s • Standard',
    promptModifier: 'standard, common, intermediate',
    pointsMultiplier: 1
  },
  HARD: {
    label: 'Hard',
    duration: 45,
    description: '45s • Complex Words',
    promptModifier: 'complex, obscure, technical, advanced, cryptic',
    pointsMultiplier: 1.5
  }
};