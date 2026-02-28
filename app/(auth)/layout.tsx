import { ReactNode } from 'react';

interface props {
  children: ReactNode;
}

export default function Layout(p: props) {
  return <div>{p.children}</div>;
}
