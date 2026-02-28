import { type VideoCardProps } from '@/components/VideoCard';
import arrowDown from '@/public/assets/icons/arrow-down.svg';
import close from '@/public/assets/icons/close.svg';
import eye from '@/public/assets/icons/eye.svg';
import google from '@/public/assets/icons/google.svg';
import hamburguer from '@/public/assets/icons/hamburger.svg';
import link from '@/public/assets/icons/link.svg';
import logo from '@/public/assets/icons/logo.svg';
import record from '@/public/assets/icons/record.svg';
import search from '@/public/assets/icons/search.svg';
import star from '@/public/assets/icons/star.svg';
import upload from '@/public/assets/icons/upload.svg';
import dummy from '@/public/assets/images/dummy.jpg';
import johnVideos from '@/public/assets/images/johnVideos.png';
import thumbnail1 from '@/public/assets/samples/thumbnail (1).png';

export const APP_TITLE = 'YOUTUBE 2';
export const APP_DESCRIPTION = 'Screen Sharing App';

export const Icons = {
  dummy: dummy,
  johnVideos: johnVideos,
  thumbnail1: thumbnail1,
  arrowDown: arrowDown,
  hamburguer: hamburguer,
  record: record,
  upload: upload,
  search: search,
  eye: eye,
  link: link,
  logo: logo,
  star: star,
  google: google,
  close: close
} as const;

export enum VideoVisibility { public = 'public', linkOnly = 'link only', private = 'private' }

export const Routes = {
  profile: 'profile',
  video: 'video',
  upload: 'upload',
  signIn: 'sign-in'
} as const;

const videoMinutes = 85.54;

const videos: VideoCardProps[] = [];
for (let i = 1; i <= 8; i++) {
  videos.push({
    id: i,
    title: 'Rick May ' + i,
    thumbnail: Icons.thumbnail1,
    createdAt: new Date(1995, 8, i, 16, 34, 90),
    userImg: Icons.dummy || Icons.johnVideos,
    username: 'John Videos',
    views: 99999999 + i,
    visibility: VideoVisibility.public,
    durationMS: (videoMinutes + i) * 60000
  } as VideoCardProps);
}
export { videos };

export const MaxSize = {
  Video: 500 * 1024 * 1024,
  Thumbnail: 10 * 1024 * 1024
} as const;

export const BUNNY = {
  STREAM_BASE_URL: 'https://video.bunnycdn.com/library',
  STORAGE_BASE_URL: 'https://sg.storage.bunnycdn.com/snapcast',
  CDN_URL: 'https://snapcast.b-cdn.net',
  EMBED_URL: 'https://iframe.mediadelivery.net/embed',
  TRANSCRIPT_URL: 'https://vz-47a08e64-84d.b-cdn.net'
};

export const emojis = [ '😂', '😍', '👍' ];

export const filterOptions = [
  'Most Viewed',
  'Most Recent',
  'Oldest First',
  'Least Viewed'
];

export const visibilities: videoVisibility[] = [ 'public', 'private' ];

export const initialVideoState = {
  isLoaded: false,
  hasIncrementedView: false,
  isProcessing: true,
  processingProgress: 0
};

export const infos = [ 'transcript', 'metadata' ];

export const DEFAULT_VIDEO_CONFIG = {
  width: { ideal: 1920 },
  height: { ideal: 1080 },
  frameRate: { ideal: 30 }
};

export const DEFAULT_RECORDING_CONFIG = {
  mimeType: 'video/webm;codecs=vp9,opus',
  audioBitsPerSecond: 128000,
  videoBitsPerSecond: 2500000
};
