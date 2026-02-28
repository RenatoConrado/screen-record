'use server';

const BUNNY_TRANSCRIPT_URL = process.env.BUNNY_TRANSCRIPT_URL;

if (!BUNNY_TRANSCRIPT_URL)
  throw new Error('BUNNY_TRANSCRIPT_URL missing');

export async function getTranscript(videoId: string) {
  const transcript = await fetch(`${BUNNY_TRANSCRIPT_URL}/${videoId}/captions/en-auto.vtt`);
  return transcript.text();
}