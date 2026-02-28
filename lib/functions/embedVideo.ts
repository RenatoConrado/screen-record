import { IFRAME_EMBED_URL } from '@/utils/constants';

const LIBRARY_ID = process.env.BUNNY_LIBRARY_ID;
if (!LIBRARY_ID)
  throw new Error('LIBRARY ID not configured');

// https://docs.bunny.net/docs/stream-embedding-videos
export function embedVideo(videoId: string) {
  return `${IFRAME_EMBED_URL}/${LIBRARY_ID}/${videoId}?autoplay=true&preload=true`;
}
