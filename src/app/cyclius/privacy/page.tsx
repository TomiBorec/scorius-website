import type { Metadata } from 'next';
import { CycliusPrivacyContent } from './CycliusPrivacyContent';

/*
  Cyclius — the bike computer by the same developer — has no site of its own; its App Store
  listing and the app's Settings point here. Unlinked on purpose, like /milius/privacy: not in
  the nav, the footer or the sitemap.
*/
export const metadata: Metadata = {
  title: 'Privacy — Cyclius',
  description:
    'Cyclius privacy policy. No accounts, no analytics, no server of our own. Your rides are stored on your iPhone.',
};

export default function CycliusPrivacyPage() {
  return <CycliusPrivacyContent />;
}
