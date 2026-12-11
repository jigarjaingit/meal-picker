// This is the frame for each page. It sets the page title and the styles.

import './globals.css';

export const metadata = {
  title: 'Meal Picker',
  description: 'Pick what to cook today.',
};

// This setting makes the page fit the width of a phone screen.
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6efe3',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
