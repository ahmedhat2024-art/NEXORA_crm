import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NEXORA CRM', description: 'NEXORA Real Estate CRM', manifest: '/manifest.json' };
export const viewport: Viewport = { themeColor: '#101827', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
