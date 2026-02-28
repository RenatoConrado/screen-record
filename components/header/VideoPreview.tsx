import { JSX } from 'react';

interface Params {
  isRecording: boolean;
  hasPreviewUrl: boolean | string;
  children: JSX.Element;
}

export default function VideoPreview({ isRecording, hasPreviewUrl, children }: Params) {
  let element: JSX.Element;

  if (isRecording)
    element = (
      <article>
        <div />
        <span>Recording</span>
      </article>
    );
  else if (hasPreviewUrl)
    element = children;
  else
    element = <p>Start a new Record</p>;

  return <section>{element}</section>;
}
