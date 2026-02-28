'use server';
import { getEnv } from '@/lib/functions/bunnyFetcher';

const THUMBNAIL_STORAGE_URL = getEnv(`NEXT_PUBLIC_BUNNY_STORAGE_URL`);
const THUMBNAIL_CDN_URL = getEnv(`NEXT_PUBLIC_BUNNY_CDN_URL`);
const STORAGE_PASSWORD = getEnv(`BUNNY_STORAGE_PASSWORD`);

type FileName = `${number}-${string}-thumbnail`;
type UploadUrl = `${string}/thumbnails/${FileName}`;
type CdnUrl = `${string}/thumbnails/${FileName}`;

export type ThumbnailUpload = { uploadUrl: UploadUrl, cdnUrl: CdnUrl, accessKey: string }

export default async function thumbnailUploadUrl(videoId: string): Promise<ThumbnailUpload> {
  const fileName: FileName = `${Date.now()}-${videoId}-thumbnail`;

  const uploadUrl: UploadUrl = `${THUMBNAIL_STORAGE_URL}/thumbnails/${fileName}`;
  const cdnUrl: CdnUrl = `${THUMBNAIL_CDN_URL}/thumbnails/${fileName}`;

  return { uploadUrl, cdnUrl, accessKey: STORAGE_PASSWORD };
}
