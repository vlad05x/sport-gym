import type { Metadata } from 'next';
import { inter, poppins } from '@/lib/fonts';
import { MuiThemeProvider } from '@/components/providers/theme-provider';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Sport Gym',
  description: 'Your fitness journey starts here',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <MuiThemeProvider>{children}</MuiThemeProvider>
      </body>
    </html>
  );
}
