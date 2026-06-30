import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tech Boss | 學習新科技，掌握新未來 | Learn the Future. Be the Future.',
  description: 'Tech Boss — AI創業支援、AI個人成長、AI內容變現。一個結合AI企業支援、AI個人成長與AI創意孵化的AI平台，專為創業者與創作者而設。',
  keywords: 'Tech Boss, 科技波士, AI app builder, no-code platform, Hong Kong startup, ERP system, corporate services, app development',
  openGraph: {
    title: 'Tech Boss | Learn the Future. Be the Future.',
    description: 'AI創業支援 · AI個人成長 · AI內容變現 — The all-in-one AI platform for Hong Kong entrepreneurs.',
    url: 'https://www.techboss.app',
    siteName: 'Tech Boss',
    locale: 'zh_HK',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
