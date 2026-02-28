export const APP_TITLE = 'Screen Record';
export const APP_DESCRIPTION = 'Screen Sharing App';

export enum VideoVisibility { public = 'public', linkOnly = 'link only', private = 'private' }

export const Routes = {
  profile: 'profile',
  video: 'video',
  upload: 'upload',
  signIn: 'sign-in'
} as const;

export const MaxSize = {
  video: 500 * 1024 * 1024,
  thumbnail: 10 * 1024 * 1024
} as const;

export const DefaultConfigs: {
  video: MediaTrackConstraints,
  recording: MediaRecorderOptions
} = {
  video: {
    width: { ideal: 1920 },
    height: { ideal: 1080 },
    frameRate: { ideal: 60 }
  },
  recording: {
    mimeType: 'video/webm;codecs=vp9,opus',
    audioBitsPerSecond: 128000,
    videoBitsPerSecond: 5000000
  }
} as const;

export const IFRAME_EMBED_URL = 'https://iframe.mediadelivery.net/embed';

export enum StorageItems {
  recordedVideo = 'recordedVideo'
}
