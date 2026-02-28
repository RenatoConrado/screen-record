'use client';

import FileInput from '@/app/(root)/upload/components/FileInput';
import FormField from '@/app/(root)/upload/components/FormField';
import { VideoVisibility } from '@/utils/constants';
import type useUploadForm from '../lib/useUploadForm';

type Props = ReturnType<typeof useUploadForm>;

export default function UploadForm({
  formData, handleInputChange, onSubmit, isSubmitting, video, thumbnail
}: Props) {
  return (
    <form onSubmit={onSubmit} className='rounded-20 shadow-10 gap-6 w-full flex flex-col px-5 py-7.5'>
      <FormField id='title'
        label='title'
        value={formData.title}
        onChange={handleInputChange}
        placeholder='Video Title'
        type='input' />
      <FormField id='description'
        label='description'
        value={formData.description}
        onChange={handleInputChange}
        placeholder='Video description'
        type='textarea' />

      <FileInput id='video'
        label='video'
        accept='video/*'
        file={video.file}
        previewUrl={video.previewUrl}
        inputRef={video.inputRef}
        onChange={video.handleFileChange}
        onReset={video.resetFile}
        type='video' />
      <FileInput id='thumbnail'
        label='thumbnail'
        accept='image/*'
        file={thumbnail.file}
        previewUrl={thumbnail.previewUrl}
        inputRef={thumbnail.inputRef}
        onChange={thumbnail.handleFileChange}
        onReset={thumbnail.resetFile}
        type='image' />

      <FormField id='visibility'
        label='visibility'
        value={formData.visibility}
        onChange={handleInputChange}
        type='select'
        options={[
          { value: VideoVisibility.public, label: VideoVisibility.public },
          { value: VideoVisibility.linkOnly, label: VideoVisibility.linkOnly },
          { value: VideoVisibility.private, label: VideoVisibility.private }
        ]} />

      <button type='submit' disabled={isSubmitting} className='submit-button'>
        {isSubmitting ? 'uploading' : 'send'}
      </button>
    </form>
  );
}