'use server';
import db from '@/drizzle/db';
import { videos } from '@/drizzle/schema';
import { getSessionUserId, validateUser } from '@/lib/actions/video/helpers/auth';
import { auth } from '@/lib/auth';
import bunnyFetcher, { getEnv } from '@/lib/functions/bunnyFetcher';
import { IFRAME_EMBED_URL, type VideoVisibility } from '@/utils/constants';
import { revalidatePath } from 'next/dist/server/web/spec-extension/revalidate';

async function revalidatePaths(paths: string[]) {
  paths;
}

const VIDEO_STREAM_URL = getEnv(`BUNNY_STREAM_URL`);
const LIBRARY_ID = getEnv(`BUNNY_LIBRARY_ID`);

interface VideoDetails {
  videoId: string,
  title: string,
  description: string,
  thumbnailUrl: string,
  visibility: VideoVisibility,
  duration?: number | null;
}

export async function saveVideoDetails(details: VideoDetails) {
  const { videoId, title, description } = details;

  const userId = await getSessionUserId(auth);
  await validateUser(videoId);

  const postBunny = await bunnyFetcher(`${VIDEO_STREAM_URL}/library/${LIBRARY_ID}/videos/${videoId}`, {
    method: 'POST',
    bunnyType: 'stream',
    body: { title, description },
    expectJson: true
  });
  console.log('save: ', postBunny);

  const insertDB = await db.insert(videos).values({
    ...details,
    videoUrl: `${IFRAME_EMBED_URL}/${LIBRARY_ID}/${videoId}`,
    userId,
  });
  console.log('insert database: ', insertDB);

  ['/'].forEach(p => revalidatePath(p));
}
