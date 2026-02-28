import { closeIcon, uploadIcon } from '@/utils/icons';
import { Image } from 'next/dist/client/image-component';
import React, { type ChangeEvent, type RefObject } from 'react';

const Upload = ({ handleUpload, id }: { id: string, handleUpload: () => void }) => (
  <figure onClick={handleUpload}>
    <Image src={uploadIcon} alt='upload' height={24} width={24} />
    <p>Click to upload your {id}</p>
  </figure>
);

function ContentType({ type, url }: { type: 'image' | 'video', url: string }) {
  switch (type) {
    case 'video':
      return <video src={url} controls />;
    case 'image':
      return <Image src={url} alt='image' fill />;
  }
}

export interface FileInputProps {
  id: string;
  label: string;
  accept: 'image/*' | 'video/*' | string;
  file: File | null;
  previewUrl: string;
  inputRef: RefObject<HTMLInputElement | null> | undefined;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onReset: (e: unknown) => void;
  type: 'image' | 'video';
}

export default function FileInput({
  accept, file, id, inputRef = undefined, label, onChange, onReset, previewUrl, type
}: FileInputProps) {
  return (
    <section className='file-input'>
      <label htmlFor={id}>{label}</label>
      <input type='file' id={id} accept={accept} ref={inputRef} onChange={onChange} hidden />
      {!previewUrl && inputRef
       ? <Upload id={id} handleUpload={(): void => inputRef.current?.click()} />
       : (
         <div>
           <ContentType type={type} url={previewUrl} />
           <button type='button' onClick={onReset}>
             <Image src={closeIcon} alt='close' height={16} width={16} />
           </button>
           <p>{file && file.name}</p>
         </div>
       )}
    </section>
  );
}
