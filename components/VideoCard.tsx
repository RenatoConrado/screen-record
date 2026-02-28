'use client';
import CopyVideo from '@/components/CopyVideo';
import { formatDuration } from '@/lib/functions/utils';
import { Routes, VideoVisibility } from '@/utils/constants';
import { dummyIcon, eyeIcon, thumbnailIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import Link from 'next/dist/client/link';
import type { StaticImport } from 'next/dist/shared/lib/get-img-props';

export interface VideoCardProps {
  id: string;
  title: string;
  thumbnail?: string | StaticImport;
  createdAt: Date;
  userImg?: string | StaticImport | null;
  username?: string | null;
  views: number;
  visibility: VideoVisibility;
  durationMS: number | null;
}

const dateOptions = {
  year: 'numeric',
  month: 'long',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: undefined,
  hourCycle: 'h24'
} as Intl.DateTimeFormatOptions;

export default function VideoCard({
  createdAt, durationMS, id, thumbnail, title, userImg, username, views, visibility
}: VideoCardProps) {
  return (
    <Link href={`/${Routes.video}/${id}`} className='video-card'>
      <Image src={thumbnail || thumbnailIcon} alt='thumbnail' height={300} width={300} className='thumbnail' />
      <article>
        <div>
          <figure>
            <Image src={userImg || dummyIcon} alt='user image' height={34} width={34} className='rounded-full aspect-square' />
            <figcaption>
              <h3>{username || 'User Not Found'}</h3>
              <p>{visibility}</p>
            </figcaption>
          </figure>

          <aside>
            <Image src={eyeIcon} alt='views' height={16} width={16} />
            <span>{views}</span>
          </aside>
        </div>

        <h2>{title}</h2>
        <h4>{createdAt.toLocaleDateString('en-GB', dateOptions)}</h4>
      </article>

      <CopyVideo id={id} height={18} width={18} />

      <div className='duration'>{formatDuration(durationMS || 0)}</div>
    </Link>
  );
}
