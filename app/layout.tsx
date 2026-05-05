import './globals.css';

export const metadata = {
  title: {
    default: 'MarketLink',
    template: '%s | MarketLink',
  },
  description: 'MarketLink app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
