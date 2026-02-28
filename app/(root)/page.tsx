import Header from '@/components/header/Header';
import Pagination from '@/components/Pagination';
import VideoCard from '@/components/VideoCard';
import VideosGrid from '@/components/VideosGrid';
import { getAllVideos } from '@/lib/actions/video';
import type { VideoRecord } from '@/lib/types/database';

declare interface Props {
  searchParams: Promise<{ query?: string, filter?: string, page?: `${number}`; }>;
}

async function Page({ searchParams }: Props) {
  const { query, filter, page } = await searchParams;
  const { videos, pagination } = await getAllVideos(query, filter, Number(page) || 1);

  return <>
    <Header title='All Videos' subHeader='Public Library' />
    <VideosGrid length={videos.length}>
      {videos.map(({ video, user }: VideoRecord) =>
        <VideoCard
          key={video.id}
          id={video.id}
          title={video.title}
          thumbnail={video.thumbnailUrl}
          createdAt={video.createdAt}
          userImg={user?.image}
          username={user?.name}
          views={video.views}
          visibility={video.visibility}
          durationMS={video.duration}
        />
      )}
    </VideosGrid>
    <Pagination
      page={pagination.currentPage}
      totalPages={pagination.totalPages}
      queryString={query}
      filterString={filter}
    />
  </>;
}

export default Page;
