'use client';
import { Routes } from '@/utils/constants';
import { useRouter } from 'next/dist/client/components/navigation';
import { Image } from 'next/dist/client/image-component';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import { type ReactNode, useCallback } from 'react';

interface ProfilePictureProps {
  id?: string;
  img: string | StaticImport;
  username?: string;
  width: number;
  height: number;
  children?: ReactNode;
}

export default function ProfilePicture({ id, img, username, height, width, children }: ProfilePictureProps) {
  const router = useRouter();
  const handleProfileClick = useCallback(() => router.push(`/${Routes.profile}/${id}`), [ id, router ]);
  return (
    <button onClick={handleProfileClick} className='rounded-full overflow-hidden'>
      <Image src={img} alt={`User ${username}`} className='rounded-full' height={height} width={width} />
      {children}
    </button>
  );
}
