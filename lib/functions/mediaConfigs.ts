import { DefaultConfigs } from '@/utils/constants';

export interface MediaStreams {
  displayStream: MediaStream;
  micStream: MediaStream | null;
  hasDisplayAudio: boolean;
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

      micStream.getAudioTracks().forEach((track: MediaStreamTrack) => {
        track.enabled = true;
      });
    } catch (e) {
      console.error('Failed to get microphone:', e);
      micStream = null;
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
  const gainNode = audioContext.createGain();
  gainNode.gain.value = newGain;

  audioContext.createMediaStreamSource(stream)
    .connect(gainNode)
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
  let recorder: MediaRecorder;
  try {
    recorder = new MediaRecorder(mediaStream, DefaultConfigs.recording);
  } catch (e) {
    console.error('Cannot setup Media Recorder using default config', e);
    recorder = new MediaRecorder(mediaStream);
  }
  return recorder;
}

type Resolve = (value: (number | PromiseLike<number | null> | null)) => void;

function resolver(resolve: Resolve, url: string) {
  const video = document.createElement('video');
  video.preload = 'metadata';

  let duration: number | null = null;
  if (isFinite(video.duration) && video.duration)
    duration = Math.round(video.duration);

  video.onloadedmetadata = () => {
    URL.revokeObjectURL(video.src);
    resolve(duration);
  };

  video.onerror = () => {
    URL.revokeObjectURL(video.src);
    resolve(null);
  };

  video.src = url;
}

export function getVideoDuration(url: string): Promise<number | null> {
  return new Promise(resolve => resolver(resolve, url));
}

interface RecordingHandlers {
  onDataAvailable: (e: BlobEvent) => void;
  onStop: () => void;
}

export function setupRecording(
  mediaStream: MediaStream,
  { onDataAvailable, onStop }: RecordingHandlers
): MediaRecorder {

}
