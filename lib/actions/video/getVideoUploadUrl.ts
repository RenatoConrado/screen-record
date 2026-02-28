'use server';
import { auth } from '@/lib/auth';
import bunnyFetcher, { getEnv } from '@/lib/functions/bunnyFetcher';
import { getSessionUserId } from '@/lib/functions/utils';

const VIDEO_STREAM_URL = getEnv(`NEXT_PUBLIC_BUNNY_STREAM_URL`);
const LIBRARY_ID = getEnv(`BUNNY_LIBRARY_ID`);
const STREAM_PASSWORD = getEnv(`BUNNY_STREAM_PASSWORD`);

export type VideoUpload = { videoId: unknown, uploadUrl: string, accessKey: string }

export default async function videoUploadUrl(): Promise<VideoUpload> {
  await getSessionUserId(auth);

  const videoResponse = await bunnyFetcher(`${VIDEO_STREAM_URL}/${LIBRARY_ID}/videos`, {
    method: 'POST',
    body: { title: 'temp', collectionId: '' },
    bunnyType: 'stream'
  });

  const uploadUrl = `${VIDEO_STREAM_URL}/${LIBRARY_ID}/videos/${videoResponse.guid}`;

  return { videoId: videoResponse.guid, uploadUrl, accessKey: STREAM_PASSWORD };
}
