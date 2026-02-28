export function getEnv(key: string): string {
  const value = process.env[key];
  if (!value)
    throw new Error(`env "${key}" not configured`);
  return value;
}

export interface FetchOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: unknown;
  expectJson: boolean;
}

export default async function bunnyFetcher<T = Record<string, unknown>>(
  url: string,
  options: FetchOptions & { bunnyType: 'stream' | 'storage' }
): Promise<T> {
  let key = '';
  switch (options.bunnyType) {
    case 'stream':
      key = getEnv('BUNNY_STREAM_PASSWORD');
      break;
    case 'storage':
      key = getEnv('BUNNY_STORAGE_PASSWORD');
  }

  let stream = {};
  if (options.bunnyType === 'stream') {
    let body = {};
    if (options.body)
      body = { 'content-type': 'application/json' };

    stream = { accept: 'application/json', ...body };
  }

  const requestHeaders = { ...options.headers, accessKey: key, ...stream };

  let body = {};
  if (options.body)
    body = { body: JSON.stringify(options.body) };

  const requestOptions: RequestInit = {
    method: options.method || 'GET',
    headers: requestHeaders,
    ...body
  };

  const response = await fetch(url, requestOptions);

  if (!response.ok)
    throw new Error(`Bunny API error ${await response.text()}`, { cause: response });

  if (options.method === 'DELETE' || !options.expectJson)
    return true as T;

  return await response.json();
}
