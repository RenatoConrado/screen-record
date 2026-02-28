import { embedVideo } from '@/lib/functions/embedVideo';

interface Props {
  id: string;
  className?: string;
}

export default function VideoPlayer({ id, className }: Props) {
  console.log(embedVideo(id));
  return <div className='video-player'>
    <iframe
      src={embedVideo(id)}
      loading='lazy'
      title='Video player'
      style={{ border: 0, zIndex: 509 }}
      allowFullScreen
      allow='accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture'
      className={className}
    />
  </div>;
};
