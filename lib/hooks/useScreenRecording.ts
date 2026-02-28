import { cleanupRecording, createAudioMixer, createRecordingBlob, getMediaStreams, setupRecording } from '@/lib/functions/mediaConfigs';
import { calculateRecordingDurationMS } from '@/lib/functions/utils';
import { useEffect, useRef, useState } from 'react';

export interface RecordingState {
  isRecording: boolean;
  blob: Blob | null;
  url: string;
  duration: number;
}

declare interface ExtendedMediaStream extends MediaStream {
  originalStreams?: MediaStream[];
}

interface ScreenRecordReturn {
  recording: RecordingState,
  startRecording: (withMic?: boolean) => Promise<boolean>;
  stopRecording: () => void;
  resetRecording: () => void;
}

export default function useScreenRecording(): ScreenRecordReturn {
  const [ recording, setRecording ] = useState<RecordingState>({
    isRecording: false,
    blob: null,
    url: '',
    duration: 0
  });

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<ExtendedMediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const startTimeRef = useRef<number | null>(null);

  function stopRecording(): void {
    cleanupRecording(
      mediaRecorderRef.current,
      streamRef.current,
      streamRef.current?.originalStreams
    );

    streamRef.current = null;

    setRecording(prev => ({ ...prev, isRecording: false }));
  }

  useEffect(() => {
    return () => {
      stopRecording();

      if (recording.url)
        URL.revokeObjectURL(recording.url);

      if (audioContextRef.current && audioContextRef.current.state !== 'closed')
        audioContextRef.current.close().catch(console.error);

      audioContextRef.current = null;
    };
  }, [ recording.url ]);

  function handleRecordingStop() {
    const { blob, url } = createRecordingBlob(chunksRef.current);
    const duration = calculateRecordingDurationMS(startTimeRef.current);

    setRecording(prev => (
      { ...prev, blob, url, duration, isRecording: false }
    ));
  }

  async function startRecording(withMic = true): Promise<boolean> {
    try {
      stopRecording();

      const { displayStream, micStream, hasDisplayAudio } = await getMediaStreams(withMic);
      const combinedStream = new MediaStream() as ExtendedMediaStream;

      function addTrack(track: MediaStreamTrack): void {
        combinedStream.addTrack(track);
      }

      displayStream.getVideoTracks().forEach(addTrack);

      if (hasDisplayAudio || micStream) {
        audioContextRef.current = new AudioContext();
        const audioDestination = createAudioMixer(
          audioContextRef.current,
          { displayStream, micStream, hasDisplayAudio }
        );
        if (audioDestination)
          audioDestination.stream.getAudioTracks().forEach(addTrack);
      }

      combinedStream.originalStreams = [ displayStream, ...(micStream ? [ micStream ] : []) ];
      streamRef.current = combinedStream;

      mediaRecorderRef.current = setupRecording(combinedStream, {
        onDataAvailable: (e): number => e.data.size && chunksRef.current.push(e.data),
        onStop: handleRecordingStop
      });

      chunksRef.current = [];
      startTimeRef.current = Date.now();
      mediaRecorderRef.current.start(1000);

      setRecording(prev => ({ ...prev, isRecording: true }));
      return true;
    } catch (e) {
      console.error('Error while Recording ', e);
      return false;
    }
  }

  function resetRecording() {
    stopRecording();

    if (recording.url)
      URL.revokeObjectURL(recording.url);

    setRecording({
      isRecording: false,
      blob: null,
      url: '',
      duration: 0
    });

    startTimeRef.current = null;
  }

  return { recording, startRecording, stopRecording, resetRecording };
}
