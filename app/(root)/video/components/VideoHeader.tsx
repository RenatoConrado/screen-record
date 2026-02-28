import CopyVideo from '@/components/CopyVideo';
import ProfilePicture from '@/components/ProfilePicture';
import type { VideoRecord } from '@/lib/types/database';
import { getDaysAgo } from '@/lib/functions/utils';
import { dummyIcon } from '@/utils/icons';

export default function VideoHeader({ user, video }: VideoRecord) {
  const username = user?.name || 'guest';

  return (
    <header className='detail-header'>
      <aside className='user-info'>
        <h1>{video.title}</h1>
        <figure>
          <ProfilePicture id={user?.id} img={user?.image || dummyIcon} username={username} width={24} height={24}>
            <h2>{username}</h2>
          </ProfilePicture>
          <figcaption>
            <span className='mt-1'>- {getDaysAgo(video.createdAt)}</span>
          </figcaption>
        </figure>
      </aside>

      <aside className='cta'>
        <CopyVideo id={video.id} width={24} height={24} />
      </aside>
    </header>
  );
}
