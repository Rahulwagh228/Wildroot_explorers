import './globals.css';

export const metadata = {
  title: 'WildRoot Explorers — Weekend Wilderness Trips',
  description:
    'WildRoot Explorers organises weekend wilderness treks, camping and offbeat adventures. Travel with a community that lives for the outdoors.',
  keywords: [
    'WildRoot Explorers',
    'weekend trek',
    'wilderness tour',
    'travel group',
    'camping',
    'adventure trips',
    'India treks',
  ],
  openGraph: {
    title: 'WildRoot Explorers — Weekend Wilderness Trips',
    description:
      'Travel with a community that lives for the outdoors. Weekend treks, camping and offbeat adventures.',
    images: ['/logo.png'],
  },
  icons: {
    icon: '/logo.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f2419',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
