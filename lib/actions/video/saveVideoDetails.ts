import { auth } from '@/lib/auth';
import bunnyFetcher from '@/lib/functions/bunnyFetcher';
import { getSessionUserId } from '@/lib/functions/utils';
import type { VideoVisibility } from '@/utils/constants';

export default async function VideoDetails(
  videoId: string,
  title: string,
  description: string,
  thumbnail: string,
  tags: string | string[],
  visibility: VideoVisibility,
  duration?: number | null
) {
  const userId = await getSessionUserId(auth);

  await bunnyFetcher(``)
};
