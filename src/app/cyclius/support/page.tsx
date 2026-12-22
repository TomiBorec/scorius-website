import type { Metadata } from 'next';
import { CycliusSupportContent } from './CycliusSupportContent';

/* Unlinked on purpose, like /cyclius/privacy: the App Store listing is the way in. */
export const metadata: Metadata = {
  title: 'Support — Cyclius',
  description: 'Help with Cyclius, the bike computer for iPhone and Apple Watch.',
};

export default function CycliusSupportPage() {
  return <CycliusSupportContent />;
}
