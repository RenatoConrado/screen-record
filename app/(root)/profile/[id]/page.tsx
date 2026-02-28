import Header from '@/components/header/Header';
import VideoCard from '@/components/VideoCard';
import VideosGrid from '@/components/VideosGrid';
import { getAllVideosByUser } from '@/lib/actions/video';
import type { VideoRecord } from '@/lib/types/database';
import { dummyIcon } from '@/utils/icons';
import { redirect } from 'next/navigation';

interface Props {
  params: Promise<{ id?: string; }>;
  searchParams: Promise<{ query?: string, filter?: string; }>;
}

export default async function Page({ params, searchParams }: Props) {
  const { id } = await params;
  if (!id)
    redirect('/404');

  const { query, filter } = await searchParams;
  const { user, videos, count } = await getAllVideosByUser(id, query, filter);
  if (!user)
    redirect('/404');

  return <>
    <Header subHeader={user.email} title={user.name} userImage={user?.image || dummyIcon} />
    <VideosGrid length={videos.length}>
      {videos.map(({ video }: VideoRecord) =>
        <VideoCard
          key={video.id}
          id={video.id}
          title={video.title}
          thumbnail={video.thumbnailUrl}
          createdAt={video.createdAt}
          userImg={user.image}
          username={user.name}
          views={video.views}
          visibility={video.visibility}
          durationMS={video.duration}
        />
      )}
    </VideosGrid>
  </>;
}
