'use server';
import { getSessionUserId } from '@/lib/actions/video/helpers/auth';
import { auth } from '@/lib/auth';
import bunnyFetcher, { getEnv } from '@/lib/functions/bunnyFetcher';

const VIDEO_STREAM_URL = getEnv(`BUNNY_STREAM_URL`);
const LIBRARY_ID = getEnv(`BUNNY_LIBRARY_ID`);
const STREAM_PASSWORD = getEnv(`BUNNY_STREAM_PASSWORD`);

export type VideoResponse = { guid: string, status: number, encodeProgress?: number }
export type VideoUpload = { videoId: string, videoUploadUrl: string, videoAccessKey: string }

export async function getVideoUploadUrl(): Promise<VideoUpload> {
  await getSessionUserId(auth);

  // https://docs.bunny.net/api-reference/stream/manage-videos/create-video
  const videoResponse = await bunnyFetcher<VideoResponse>(
    `${VIDEO_STREAM_URL}/library/${LIBRARY_ID}/videos`,
    {
      method: 'POST',
      body: { title: 'temp' },
      bunnyType: 'stream',
      expectJson: true
    }
  );

  console.log(videoResponse);
  return {
    videoId: videoResponse.guid,
    videoUploadUrl: `${VIDEO_STREAM_URL}/library/${LIBRARY_ID}/videos/${videoResponse.guid}`,
    videoAccessKey: STREAM_PASSWORD
  };
}
