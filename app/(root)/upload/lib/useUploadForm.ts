import type { onChangeParam } from '@/app/(root)/upload/lib/FormFieldProps';
import { getThumbnailUploadUrl, getVideoUploadUrl, saveVideoDetails } from '@/lib/actions/video';
import { useFileInput } from '@/lib/hooks/useFileInput';
import type { StorageVideo } from '@/lib/types/storage';
import { MaxSize, StorageItems, VideoVisibility } from '@/utils/constants';
import { useRouter } from 'next/navigation';

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';

type FormValues = { title: string, description: string, visibility: VideoVisibility; };
const formValues = { title: '', description: '', visibility: VideoVisibility.public };

async function uploadFileToBunny(file: File, uploadUrl: string, accessKey: string) {
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-type': file.type, AccessKey: accessKey },
    body: file
  });
  if (!res.ok)
    throw new Error('Upload failed', { cause: res });
}

export default function useUploadForm() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState<FormValues>(formValues);
  const [videoDuration, setVideoDuration] = useState(0);

  const video = useFileInput(MaxSize.video);
  const thumbnail = useFileInput(MaxSize.thumbnail);

  useEffect(() => {
    if (video.duration)
      setVideoDuration(video.duration);
  }, [video.duration]);

  useEffect(() => {
    (async () => {
      try {
        const storedVideo = sessionStorage.getItem(StorageItems.recordedVideo);
        if (!storedVideo)
          return;

        const { name, url, type, duration } = JSON.parse(storedVideo) as StorageVideo;

        const blob = await fetch(url).then(v => v.blob());
        const file = new File([blob], name, { type, lastModified: Date.now() });

        if (video.inputRef.current) {
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(file);
          video.inputRef.current.files = dataTransfer.files;

          const event = new Event('change', { bubbles: true });
          video.inputRef.current.dispatchEvent(event);

          const changeEvent = {
            target: { files: dataTransfer.files }
          } as ChangeEvent<HTMLInputElement>;

          video.handleFileChange(changeEvent);

          if (duration)
            setVideoDuration(duration);

          sessionStorage.removeItem('recordedVideo');
          URL.revokeObjectURL(url);
        }
      } catch (e) {
        console.error('Error while loading recording video', e);
      }
    })();
  }, [video]);

  const handleInputChange = useCallback((e: onChangeParam) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  }, []);

  const onSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!video.file || !thumbnail.file)
        return setError('Please upload video and thumbnail');

      if (!formData.title || !formData.description)
        return setError('Please fill the form');

      const { videoId, videoUploadUrl, videoAccessKey } = await getVideoUploadUrl();
      if (!videoUploadUrl || !videoAccessKey)
        throw new Error('Failed to get video', { cause: { videoUploadUrl, videoAccessKey } });

      await uploadFileToBunny(video.file, videoUploadUrl, videoAccessKey);

      const { thumbnailUploadUrl, thumbnailCdnUrl, thumbnailAccessKey }
        = await getThumbnailUploadUrl(videoId);

      if (!thumbnailUploadUrl || !thumbnailCdnUrl)
        throw new Error('Failed to get thumbnail');

      await uploadFileToBunny(thumbnail.file, thumbnailUploadUrl, thumbnailAccessKey);

      await saveVideoDetails({
        videoId,
        title: formData.title,
        description: formData.description,
        thumbnailUrl: thumbnailCdnUrl,
        visibility: formData.visibility,
        duration: videoDuration
      });

      router.push('/');
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
        console.error('Error Submitting ', error, 'cause: ', error.cause);
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, router, thumbnail.file, video.file, videoDuration]);

  return { formData, handleInputChange, onSubmit, isSubmitting, error, setError, video, thumbnail, videoDuration };
}