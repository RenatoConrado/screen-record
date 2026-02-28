import { DefaultConfigs } from '@/utils/constants';

export interface MediaStreams {
  displayStream: MediaStream;
  micStream: MediaStream | null;
  hasDisplayAudio: boolean;
}

function enableTrack(track: MediaStreamTrack): void {
  track.enabled = true;
}

export async function getMediaStreams(withMic: boolean): Promise<MediaStreams> {
  const displayStream = await navigator.mediaDevices.getDisplayMedia({
    video: DefaultConfigs.video,
    audio: true
  });

  const hasDisplayAudio: boolean = displayStream.getAudioTracks().length > 0;

  let micStream: MediaStream | null = null;
  if (withMic) {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStream.getAudioTracks().forEach(enableTrack);
    } catch (e) {
      console.error('Failed to get microphone:', e);
    }
  }

  return { displayStream, micStream, hasDisplayAudio };
}

function mixAudio(
  audioContext: AudioContext,
  destination: MediaStreamAudioDestinationNode,
  stream: MediaStream,
  newGain: number
): void {
  const node = audioContext.createGain();
  node.gain.value = newGain;

  audioContext.createMediaStreamSource(stream)
    .connect(node)
    .connect(destination);
}

export function createAudioMixer(
  audioContext: AudioContext,
  { displayStream, micStream, hasDisplayAudio }: MediaStreams
): MediaStreamAudioDestinationNode | null {
  if (!displayStream && !micStream)
    return null;

  const destination = audioContext.createMediaStreamDestination();

  if (hasDisplayAudio)
    mixAudio(audioContext, destination, displayStream, 0.7);
  if (micStream)
    mixAudio(audioContext, destination, micStream, 1.5);

  return destination;
}

export function setupMediaRecorder(mediaStream: MediaStream): MediaRecorder {
  try {
    return new MediaRecorder(mediaStream, DefaultConfigs.recording);
  } catch (e) {
    console.error('Cannot setup Media Recorder using default config', e);
    return new MediaRecorder(mediaStream);
  }
}

function getDuration(duration: number) {
  if (isFinite(duration) && duration > 0)
    return Math.round(duration);
  return null;
}

export function getVideoDuration(url: string): Promise<number | null> {
  return new Promise(resolve => {
    const video = document.createElement('video');
    video.preload = 'metadata';

    video.onloadedmetadata = () => {
      URL.revokeObjectURL(video.src);
      resolve(getDuration(video.duration));
    };

    video.onerror = () => {
      URL.revokeObjectURL(video.src);
      resolve(null);
    };

    video.src = url;
  });
}

export interface RecordingHandlers {
  onDataAvailable: (e: BlobEvent) => void;
  onStop: () => void;
}

export function setupRecording(
  mediaStream: MediaStream,
  { onDataAvailable, onStop }: RecordingHandlers
): MediaRecorder {
  const recorder = setupMediaRecorder(mediaStream);

  recorder.ondataavailable = onDataAvailable;
  recorder.onstop = onStop;

  return recorder;
}

function stopStreamTrack(stream: MediaStream): void {
  stream.getTracks().forEach(track => track.stop());
}

export function cleanupRecording(
  recorder: MediaRecorder | null,
  mediaStream: MediaStream | null,
  originalStreams?: MediaStream[]
): void {
  if (recorder && recorder.state !== 'inactive')
    recorder.stop();

  if (mediaStream)
    stopStreamTrack(mediaStream);

  if (originalStreams)
    originalStreams.forEach(stopStreamTrack);
}

export type RecordingBlob = { blob: Blob; url: string; }

export function createRecordingBlob(chunks: Blob[]): RecordingBlob {
  const blob = new Blob(chunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);

  return { blob, url };
}
