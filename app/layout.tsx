import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ReceiptScan — OCR Receipts into Tax-Ready Expense Reports',
  description: 'Mobile app for 1099 contractors. Scan receipts, extract data via OCR, categorize expenses, and generate IRS-compliant reports automatically.',
  manifest: '/manifest.json',
  themeColor: '#0d1117',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4d88a385-b550-4a50-b6d7-60c7ea7531b6"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
