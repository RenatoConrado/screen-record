'use client';

import Modal from '@/components/Modal';
import RecordingButtons from '@/components/header/RecordingButtons';
import VideoPreview from '@/components/header/VideoPreview';
import useScreenRecording from '@/lib/hooks/useScreenRecording';
import type { StorageVideo } from '@/lib/types/storage';
import { Routes, StorageItems } from '@/utils/constants';
import { recordIcon } from '@/utils/icons';
import { useRouter } from 'next/dist/client/components/navigation';
import { Image } from 'next/dist/client/image-component';
import { useRef, useState } from 'react';

export default function RecordScreen() {
  const router = useRouter();
  const [ isOpen, setIsOpen ] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { recording, startRecording, stopRecording, resetRecording } = useScreenRecording();

  function closeModal() {
    resetRecording();
    setIsOpen(false);
  }

  async function handleStart() {
    await startRecording();
  }

  async function handleRestart() {
    resetRecording();
    await startRecording();

    if (recording.url && videoRef.current)
      videoRef.current.src = recording.url;
  }

  function handleUpload() {
    if (!recording.blob)
      return;
    const { blob, duration } = recording;

    const recordedVideo: StorageVideo = {
      name: 'screen-record.webm',
      url: URL.createObjectURL(blob),
      type: blob.type,
      size: blob.size,
      duration: duration || 0
    };

    sessionStorage.setItem(StorageItems.recordedVideo, JSON.stringify(recordedVideo));

    router.push(`/${Routes.upload}`);
    closeModal();
  }

  return (
    <div className='record'>
      <button className='primary-btn' onClick={() => setIsOpen(true)}>
        <Image src={recordIcon} alt='Record' height={16} width={16} />
        <span>Record</span>
      </button>

      <Modal title='Record Screen' isOpen={isOpen} onClose={closeModal}>
        <VideoPreview isRecording={recording.isRecording} hasPreviewUrl={recording.url}>
          <video src={recording.url} ref={videoRef} controls preload='metadata' />
        </VideoPreview>

        <RecordingButtons
          isRecording={recording.isRecording}
          hasPreviewUrl={recording.url}
          handleStart={handleStart}
          handleStop={stopRecording}
          handleRestart={handleRestart}
          handleUpload={handleUpload}
        />
      </Modal>
    </div>
  );
};
