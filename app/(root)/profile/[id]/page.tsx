import Header from '@/components/Header';
import VideoCard from '@/components/VideoCard';
import { Icons, videos } from '@/util/constants';

interface Props {
  params: Promise<Record<string, string>>;
}

export default async function Page(p: Props) {
  const { id } = await p.params;
  return (
    <>
      <Header subHeader='emailexample@example.com' title='Person Name' userImage={Icons.dummyIcon} />
      <h1 className='text-2xl font-karla'>ID: {id}</h1>
      <section className='video-grid'>
        {videos.map(v => <VideoCard key={v.id} {...v} />)}
      </section>
    </>
  );
}
