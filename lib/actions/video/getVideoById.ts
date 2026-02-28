'use server';
import { videos } from '@/drizzle/schema';
import { buildVideoWithUserQuery } from '@/lib/actions/video/helpers/buildVideo';
import type { VideoRecord } from '@/lib/types/database';
import { eq } from 'drizzle-orm';

export async function getVideoById(videoId: string): Promise<VideoRecord | null> {
  const [ videoRecord ] = await buildVideoWithUserQuery()
    .where(eq(videos.id, videoId));

  return videoRecord ?? null;
}
