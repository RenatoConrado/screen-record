import { satoshi } from '@/fonts/font';
import { APP_DESCRIPTION, APP_TITLE } from '@/utils/constants';
import type { Metadata } from 'next';
import { Karla } from 'next/font/google';
import './globals.css';
import React from 'react';

const geistKarla = Karla({ variable: '--font-geist-karla', subsets: [ 'latin' ] });

export const metadata: Metadata = {
  title: APP_TITLE,
  description: APP_DESCRIPTION,
  icons: { icon: '/assets/icons/logo.svg' },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang='en'>
    <body className={`${geistKarla.variable} ${satoshi.variable} font-karla antialiased`}>
    {children}
    </body>
    </html>
  );
}
