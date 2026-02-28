import ProfilePicture from '@/components/ProfilePicture';
import RecordScreen from '@/components/header/RecordScreen';
import { Routes } from '@/utils/constants';
import { dummyIcon, uploadIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import Link from 'next/dist/client/link';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import Searchbar from './Searchbar';

interface HeaderProps {
  subHeader: string;
  title: string;
  userImage?: string | StaticImport;
}

export default function Header(p: HeaderProps) {
  return <>
    <header className='header'>
      <section className='header-container'>
        <div className='details'>
          <ProfilePicture img={p.userImage || dummyIcon} width={66} height={66} id='123' />
          <article>
            <p>{p.subHeader}</p>
            <h1>{p.title}</h1>
          </article>
        </div>

        <aside>
          <Link href={`/${Routes.upload}`}>
            <Image src={uploadIcon} alt='upload' height={16} width={16} />
            <span>Upload</span>
          </Link>
          <RecordScreen />
        </aside>
      </section>
    </header>
    <Searchbar />
  </>;
}
