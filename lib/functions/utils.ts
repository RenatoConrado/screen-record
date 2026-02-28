import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function changeUrlParams(
  originalParams: URLSearchParams,
  newParams: Record<string, string | null | undefined>,
  basePath: string = '/'
): string {
  originalParams = new URLSearchParams(originalParams.toString());

  Object.entries(newParams)
    .forEach(([ key, value ]): void => {
      if (value)
        originalParams.set(key, value);
      else
        originalParams.delete(key);
    });

  return `${basePath}?${originalParams.toString()}`;
}

export function formatDuration(ms: number): string {
  let seconds: number | string = Math.floor(ms / 1000);
  const minutes = Math.floor((seconds % 3600) / 60);
  const hours = Math.floor(seconds / 3600);

  seconds = (seconds % 60).toString().padStart(2, '0');

  return hours ? `${hours}:${minutes.toString().padStart(2, '0')}:${seconds}` : `${minutes}:${seconds}`;
}

export function calculateRecordingDurationMS(startTimeMS: number | null): number {
  return startTimeMS ? Math.round(Date.now() - startTimeMS) : 0;
}

const DAY_TO_MILLISECOND = 1000 * 60 * 60 * 24;

const getDiff = (date: Date) => new Date().getTime() - new Date(date).getTime();

export function getDaysAgo(date: Date): string {
  const diffDays = Math.floor(getDiff(date) / DAY_TO_MILLISECOND);

  switch (diffDays) {
    case 0:
      return 'Today';
    case 1:
      return '1 day ago';
    default:
      return `${diffDays} days ago`;
  }
}
