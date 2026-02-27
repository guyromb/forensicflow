import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ForensicFlow', description: 'AI document forensic tool that analyzes bank and brokerage statements to detect concealed assets, suspicious transfer pa' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
