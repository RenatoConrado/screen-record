'use client';
import ProfilePicture from '@/components/ProfilePicture';
import { authClient } from '@/lib/auth-client';
import { APP_TITLE } from '@/utils/constants';
import { dummyIcon, logoIcon, logoutIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import Link from 'next/dist/client/link';

export default function Navbar() {
  const session = authClient.useSession();
  const user = session.data?.user;

  const dimensions = { width: 32, height: 32 };
  return (
    <header className='navbar'>
      <nav>
        <Link href='/'>
          <Image src={logoIcon} alt={'Logo'} {...dimensions} />
          <h1>{APP_TITLE}</h1>
        </Link>
        {user && (
          <figure>
            <ProfilePicture id={user.id} img={user.image || dummyIcon} username={user.name} {...dimensions} />
            <button className='cursor-pointer'>
              <Image src={logoutIcon} alt='logout' width={24} height={24} className='rotate-180' />
            </button>
          </figure>
        )}
      </nav>
    </header>
  );
}
