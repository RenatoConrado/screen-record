'use server';

import db from '@/drizzle/db';
import { user as userDB, videos } from '@/drizzle/schema';
import { auth } from '@/lib/auth';
import { VideoVisibility } from '@/utils/constants';
import { and, eq, ilike, type SQL } from 'drizzle-orm';
import { headers } from 'next/headers';
import { buildVideoWithUserQuery } from './helpers/buildVideo';
import { getOrderByClause } from '@/lib/functions/queryDatabase';
import type { GetAllVideosByUser } from '@/lib/types/database';

export async function getAllVideosByUser(
  paramUserId: string,
  searchQuery?: string,
  sortFilter?: string
): Promise<GetAllVideosByUser> {
  const session = await auth.api.getSession({ headers: await headers() });
  const sessionUserId = session?.user.id;

  const { id, name, image, email } = userDB;
  const [userInfo] = await db.select({ id, name, image, email })
    .from(userDB)
    .where(eq(id, paramUserId));

  if (!userInfo)
    throw new Error('User not found', { cause: { paramUserId, id } });

  const videoConditions: SQL[] = [];
  if (sessionUserId !== paramUserId)
    videoConditions.push(eq(videos.visibility, VideoVisibility.public));

  videoConditions.push(eq(videos.userId, paramUserId));

  if (searchQuery?.trim())
    videoConditions.push(ilike(videos.title, `%${searchQuery}%`));

  const userVideos = await buildVideoWithUserQuery()
    .where(and(...videoConditions))
    .orderBy(getOrderByClause(sortFilter));

  return { user: userInfo, videos: userVideos, count: userVideos.length };
}