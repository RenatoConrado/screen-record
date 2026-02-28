'use client';
import { useState } from 'react';
import Transcript, { type TranscriptProps } from './Transcript';
import Metadata, { type MetadataProps } from './Metadata';
import { cn } from '@/lib/functions/utils';

export default function VideoInfo(p: MetadataProps & TranscriptProps) {
  const [info, setInfo] = useState<'transcript' | 'metadata'>('transcript');
  const buttonStyle = cn({
    "text-pink-100 border-b-2 border-pink-100": info === 'transcript',
  });
  return (
    <section className='video-info'>
      <nav>
        <button
          className={buttonStyle}
          onClick={() => setInfo('transcript')}
        >
          transcript
        </button>
        <button
          className={buttonStyle}
          onClick={() => setInfo('metadata')}
        >
          metadata
        </button>
      </nav>
      {info === 'transcript'
        ? <Transcript transcript={p.transcript} />
        : <Metadata {...p} />}
    </section>
  );
}