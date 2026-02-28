import { ReactNode } from 'react';

interface props {
  children: ReactNode;
}

export default function Layout(p: props) {
  return <main className='sign-in'>{p.children}</main>;
}
