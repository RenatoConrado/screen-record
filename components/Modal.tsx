import { closeIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import type { ReactNode } from 'react';

export interface RecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function RecordModal({ isOpen, onClose, children }: RecordModalProps) {
  if (!isOpen)
    return;
  return (
    <section className='dialog'>
      <div className='overlay-record' onClick={onClose} />
      <div className='dialog-content'>
        <figure>
          <h3>Record Screen</h3>
          <button onClick={onClose}>
            <Image src={closeIcon} alt='close' height={20} width={20} />
          </button>
        </figure>
        {children}
      </div>
    </section>
  )
    ;
}
