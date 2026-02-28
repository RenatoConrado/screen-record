import db from '@/drizzle/db';
import { user, videos } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';

export function buildVideoWithUserQuery() {
  const { id, name, image } = user;

  return db.select({
      video: videos,
      user: { id, name, image }
    })
    .from(videos)
    .leftJoin(user, eq(id, videos.userId));
}
