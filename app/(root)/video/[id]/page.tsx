'use server';
import VideoHeader from '../components/VideoHeader';
import VideoPlayer from '@/app/(root)/video/components/VideoPlayer';
import VideoInfo from '@/components/VideoInfo';
import { getTranscript, getVideoById } from '@/lib/actions/video';
import { redirect } from 'next/dist/client/components/redirect';

interface Props {
  params: Promise<{ id: string; }>;
}

// url/:id
export default async function Page({ params }: Props) {
  const param = await params;
  console.log(param);
  const { id } = param;
  if (!id)
    redirect('/404');

  const record = await getVideoById(id);

  if (!record)
    redirect('/404');

  const { video, user } = record;
  const transcript = await getTranscript(id);
  return <>
    <VideoHeader video={video} user={user} />
    <section className='video-details'>
      <div className='content'>
        <VideoPlayer id={video.videoId} />
      </div>
      <VideoInfo
        id={id}
        url={video.videoUrl}
        title={video.title}
        description={video.description}
        createdAt={video.createdAt}
        transcript={transcript}
      />
    </section>
  </>;
}
