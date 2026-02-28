import { videoIcon } from '@/utils/icons';
import type { ReactNode } from 'react';
import EmptyState from './EmptyState';

export default function VideosGrid({ children, length }: { children: ReactNode, length: number; }) {
  if (length > 0)
    return (
      <section className='video-grid'>
        {children}
      </section>
    );
  else
    return <EmptyState icon={videoIcon} title='Videos Not Found' description='Upload a video' />;
}