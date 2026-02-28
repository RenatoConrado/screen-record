'use server';
import { getEnv } from '@/lib/functions/bunnyFetcher';

const THUMBNAIL_STORAGE_URL = getEnv(`BUNNY_STORAGE_URL`);
const THUMBNAIL_CDN_URL = getEnv(`BUNNY_CDN_URL`);
const STORAGE_PASSWORD = getEnv(`BUNNY_STORAGE_PASSWORD`);

type FileName = `${number}-${string}-thumbnail`;
type UploadUrl = `${string}/thumbnails/${FileName}`;
type CdnUrl = `${string}/thumbnails/${FileName}`;

export interface ThumbnailUpload {
  thumbnailUploadUrl: UploadUrl,
  thumbnailCdnUrl: CdnUrl,
  thumbnailAccessKey: string
}

export async function getThumbnailUploadUrl(videoId: string): Promise<ThumbnailUpload> {
  const fileName: FileName = `${Date.now()}-${videoId}-thumbnail`;

  const uploadUrl: UploadUrl = `${THUMBNAIL_STORAGE_URL}/thumbnails/${fileName}`;
  const cdnUrl: CdnUrl = `${THUMBNAIL_CDN_URL}/thumbnails/${fileName}`;

  return {
    thumbnailUploadUrl: uploadUrl,
    thumbnailCdnUrl: cdnUrl,
    thumbnailAccessKey: STORAGE_PASSWORD
  };
}
