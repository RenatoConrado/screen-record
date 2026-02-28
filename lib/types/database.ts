import type { VideoVisibility } from '@/utils/constants';

export interface Video {
  id: string,
  title: string,
  description: string,
  videoUrl: string,
  videoId: string,
  thumbnailUrl: string,
  visibility: VideoVisibility,
  userId: string,
  views: number,
  duration: number | null,
  createdAt: Date,
  updatedAt: Date;
}

export interface User {
  id: string;
  name: string;
  image: string | null;
}

export type VideoRecord = { video: Video, user: User | null; };

export type Pagination = { currentPage: number, totalPages: number, totalVideos: number, pageSize: number; };

export type GetAllVideos = { videos: Array<VideoRecord>, pagination: Pagination; };

export type GetAllVideosByUser = {
  user: User & { email: string; };
  videos: VideoRecord[];
  count: number;
};