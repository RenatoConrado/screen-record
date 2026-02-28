import { copyLinkIcon } from '@/utils/icons';
import EmptyState from './EmptyState';
import type { JSX } from 'react';
import transcriptParser from '@/lib/functions/transcriptParser';

export interface TranscriptProps {
  transcript: string;
}

export default function Transcript(p: TranscriptProps) {
  let element: JSX.Element | JSX.Element[];
  const transcript = transcriptParser(p.transcript || '');

  if (transcript.length > 0)
    element = transcript.map(({ time, text }, i) =>
      <li key={i}>
        <h2>[{time}]</h2>
        <p>{text}</p>
      </li>
    );
  else
    element = <EmptyState
      icon={copyLinkIcon}
      title='Transcript unavailable'
      description='Transcript unavailable'
    />;
  return <ul className='transcript'>{element}</ul>;
}