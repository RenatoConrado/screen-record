import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** @return - updatedURL */
export function changeUrlParam(
  originalParam: URLSearchParams,
  newParam: Record<string, string | null | undefined>,
  basePath: string = '/'
): string {
  originalParam = new URLSearchParams(originalParam.toString());

  Object.entries(newParam)
    .forEach(([ key1, value1 ]): void => {
      if (value1)
        originalParam.set(key1, value1);
      else
        originalParam.delete(key1);
    });

  return `${basePath}?${originalParam.toString()}`;
}

export function errorHandler<T, J extends unknown[]>() {

}
