'use client';
import ProfilePicture from '@/components/ProfilePicture';
import { authClient } from '@/lib/auth-client';
import { APP_TITLE } from '@/utils/constants';
import { dummyIcon, googleIcon, logoIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import Link from 'next/dist/client/link';

async function handleSignIn() {
  await authClient.signIn.social({ provider: 'google' });
};

export default function Page() {
  return <>
    <aside className='testimonial'>
      <Link href='/'>
        <Image src={logoIcon} alt='logo' height={32} width={32} />
        <h1>{APP_TITLE}</h1>
      </Link>

      <div className='description'>
        <section>
          <article>
            <ProfilePicture img={dummyIcon} width={64} height={64} id={'123'} />
            <div>
              <h2>Renato Conrado</h2>
              <p>Creator</p>
            </div>
          </article>
        </section>
      </div>

      <p>® {APP_TITLE} {new Date().getFullYear()}</p>
    </aside>

    <aside className='google-sign-in'>
      <section>
        <Link href='/'>
          <Image src={logoIcon} alt='star' height={40} width={40} />
          <h1>{APP_TITLE}</h1>
        </Link>
        <p>Create and Share your <span>{APP_TITLE}</span> videos</p>
        <button onClick={handleSignIn}>
          <Image src={googleIcon} alt='google' height={22} width={22} />
          <span>Sign-in with Google</span>
        </button>
      </section>
    </aside>
    <div className='overlay' />
  </>;
}
