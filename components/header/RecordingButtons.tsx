import { recordIcon, uploadIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import { JSX } from 'react';

interface RecordingButtonsProps {
  isRecording: boolean;
  hasPreviewUrl: boolean | string;
  handleStart: () => void;
  handleStop: () => void;
  handleRestart: () => void;
  handleUpload: () => void;
}

export default function RecordingButtons({
  isRecording, hasPreviewUrl, handleStart, handleStop, handleRestart, handleUpload
}: RecordingButtonsProps) {
  let element: JSX.Element;

  if (isRecording)
    element = (
      <button onClick={handleStop} className='record-stop'>
        <Image src={recordIcon} alt='Stop' height={16} width={16} />
        Stop
      </button>
    );

  else if (hasPreviewUrl)
    element = <>
      <button onClick={handleRestart} className='record-again'>
        <Image src={recordIcon} alt='Reset' height={16} width={16} />
        Reset
      </button>
      <button onClick={handleUpload} className='record-upload'>
        <Image src={uploadIcon} alt='upload' height={16} width={16} />
        Upload
      </button>
    </>;

  else
    element = (
      <button onClick={handleStart} className='record-start'>
        <Image src={recordIcon} alt='record' height={16} width={16} />
        Record
      </button>
    );

  return <div className='record-box'>{element}</div>;
}
