'use server';
import db from '@/drizzle/db';
import { videos } from '@/drizzle/schema';
import type { GetAllVideos } from '@/lib/types/database';
import { buildVideoWithUserQuery } from '@/lib/actions/video/helpers/buildVideo';
import { auth } from '@/lib/auth';
import { doesTitleMatch, type Filter, getOrderByClause } from '@/lib/functions/queryDatabase';
import { VideoVisibility } from '@/utils/constants';
import { and, eq, or, sql } from 'drizzle-orm';
import { headers } from 'next/headers';

export async function getAllVideos(
  searchQuery?: string,
  sortFilter?: Filter | string,
  currentPage = 1,
  pageSize = 8
): Promise<GetAllVideos> {
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session!.user.id;

  let videosToShow = or(
    eq(videos.visibility, VideoVisibility.public),
    eq(videos.userId, userId)
  );

  if (searchQuery)
    videosToShow = and(videosToShow, doesTitleMatch(videos, searchQuery));

  const [ { totalCount } ] = await db
    .select({ totalCount: sql<number>`count(*)` })
    .from(videos)
    .where(videosToShow);

  const totalVideos = Number(totalCount) || 0;
  const totalPages = Math.ceil(totalVideos / pageSize);

  const videoRecords = await buildVideoWithUserQuery()
    .where(videosToShow)
    .orderBy(getOrderByClause(sortFilter))
    .limit(pageSize)
    .offset((currentPage - 1) * pageSize);

  return {
    videos: videoRecords,
    pagination: { currentPage, totalPages, totalVideos, pageSize }
  };
}
