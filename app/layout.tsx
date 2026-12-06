import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  title: { default: 'Engineering Ticket Dataset | AI Training Data', template: '%s | Engineering Ticket Dataset' },
  description: 'Synthetic software engineering ticket dataset with incidents, fixes, SLA metrics, root causes and resolutions for machine learning and analytics.',
  keywords: ['engineering tickets', 'synthetic dataset', 'AI training data', 'incident management', 'root cause analysis'],
  authors: [{ name: 'Eugene Muinde' }],
  openGraph: { title: 'Engineering Ticket Dataset | AI Training Data', description: '500 realistic synthetic engineering records for AI training and analytics research.', type: 'website' },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className="min-h-screen bg-white text-slate-900 antialiased transition-colors dark:bg-[#0b0d13] dark:text-slate-100"><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><main id="main">{children}</main><SiteFooter /></body></html>;
}
