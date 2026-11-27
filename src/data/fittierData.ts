export type TierLetter = 'S' | 'A' | 'B' | 'C' | 'D' | 'F';

export interface TierScaleItem {
  tier: TierLetter;
  title: string;
  oneLiner: string;
  hex: string;
  bgTint: string;
  borderTint: string;
}

export const TIER_SCALE: TierScaleItem[] = [
  {
    tier: 'S',
    title: 'Locked in',
    oneLiner: 'Food, training, sleep, and stack dialed. Zero shortcuts.',
    hex: '#F7D54A',
    bgTint: 'rgba(247, 213, 74, 0.14)',
    borderTint: 'rgba(247, 213, 74, 0.45)',
  },
  {
    tier: 'A',
    title: 'Strong execution',
    oneLiner: 'Almost everything on point. Streak stays hot.',
    hex: '#5DB65C',
    bgTint: 'rgba(93, 182, 92, 0.14)',
    borderTint: 'rgba(93, 182, 92, 0.42)',
  },
  {
    tier: 'B',
    title: 'Solid baseline',
    oneLiner: 'Showed up and put the main work in.',
    hex: '#4DA3FF',
    bgTint: 'rgba(77, 163, 255, 0.14)',
    borderTint: 'rgba(77, 163, 255, 0.4)',
  },
  {
    tier: 'C',
    title: 'Mid day',
    oneLiner: 'Half locked in, half coasting.',
    hex: '#E5B842',
    bgTint: 'rgba(229, 184, 66, 0.14)',
    borderTint: 'rgba(229, 184, 66, 0.38)',
  },
  {
    tier: 'D',
    title: 'Running low',
    oneLiner: 'Short sleep or missed training pulled the day down.',
    hex: '#F0883E',
    bgTint: 'rgba(240, 136, 62, 0.14)',
    borderTint: 'rgba(240, 136, 62, 0.38)',
  },
  {
    tier: 'F',
    title: 'Full reset',
    oneLiner: 'Honest baseline to bounce back from tomorrow.',
    hex: '#8E8E98',
    bgTint: 'rgba(142, 142, 152, 0.14)',
    borderTint: 'rgba(142, 142, 152, 0.36)',
  },
];

export interface FaqItem {
  q: string;
  a: string;
  link?: {
    label: string;
    href: string;
  };
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Is it free?',
    a: 'Free to download; AI scoring and coaching are part of Pro, Pro Annual, and Unlimited.',
  },
  {
    q: 'What devices?',
    a: 'iPhone with iOS 15 or later on the US App Store.',
  },
  {
    q: 'How does FitTier grade my day?',
    a: 'Snap a meal photo or log by text, track training, sleep, and mood—FitTier weighs it all into one honest daily tier from S to F.',
  },
  {
    q: 'Is my data private?',
    a: 'Your logs stay private to your account and are never sold. Read our',
    link: {
      label: 'Privacy Policy',
      href: 'https://fittier.app/privacy.html',
    },
  },
  {
    q: 'How do I cancel?',
    a: 'Anytime in your Apple ID subscription settings.',
  },
];
