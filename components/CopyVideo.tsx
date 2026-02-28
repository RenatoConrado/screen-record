'use client';
import { copiedIcon, copyLinkIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import { type MouseEventHandler, type ReactNode, useEffect, useState } from 'react';

interface Props {
  id: string;
  height: number;
  width: number;
  children?: ReactNode;
}

export default function CopyVideo({ id, height, width, children }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy: MouseEventHandler<HTMLButtonElement> = event => {
    event.preventDefault();
    navigator.clipboard.writeText(`${window.location.origin}/video/${id}`)
      .then(() => setCopied(true));
  };

  useEffect(() => {
    if (!copied)
      return;

    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  return (
    <button onClick={handleCopy} className='copy-btn'>
      <Image src={copied ? copiedIcon : copyLinkIcon} alt='copy video link' height={height} width={width} />
      {children}
    </button>
  );
};
