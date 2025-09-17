import './globals.css';

export const metadata = {
  title: 'pgLang Framework Deck',
  description: 'Creative Compass for Art, Brand & World-Building',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang=\"en\">
      <body>{children}</body>
    </html>
  );
}
