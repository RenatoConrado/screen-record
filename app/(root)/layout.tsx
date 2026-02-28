import Navbar from '@/components/Navbar';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout(p: LayoutProps) {
  return <>
    <Navbar />
    <main className='wrapper page'>{p.children}</main>
  </>;
}
