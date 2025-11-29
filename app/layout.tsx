import type { Metadata } from 'next';
import { inter, poppins } from '@/lib/fonts';
import { MuiTheme } from '@/components/providers/theme-provider';
import { ThemeProvider } from '@/contexts/theme-context';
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <MuiTheme>{children}</MuiTheme>
        </ThemeProvider>
      </body>
    </html>
  );
}
