export interface TranscriptEntry {
  time: string;
  text: string;
}

const WEB_VTT: RegExp = /^WEBVTT\s*/;
const HH_MM_SS: RegExp = /(\d{2}:\d{2}:\d{2})\.\d{3}\s-->\s(\d{2}:\d{2}:\d{2})\.\d{3}/;

function saveBlock(text: string[], time: string | null, result: TranscriptEntry[]): void {
  if (text.length && time)
    result.push({ time, text: text.join(' ') });
}

/**
 * ```
 * 00:00:01.000 --> 00:00:03.000
 * Hey
 *
 * 00:00:04.000 --> 00:00:06.000
 * How are you?
 * ```
 * @example
 * ```ts
 * [
 *   { time: "00:00:01", text: "Hey What's up?" },
 *   { time: "00:00:04", text: "How are you?" }
 * ]
 * ```
 */
export default function transcriptParser(transcript: string): TranscriptEntry[] {
  const lines = transcript.replace(WEB_VTT, '').split('\n');
  const result: TranscriptEntry[] = [];

  let currentText: string[] = [];
  let currentTime: string | null = null;

  const nextTime = (t: RegExpMatchArray) => t[1];

  for (const line of lines) {
    const trimmed = line.trim();
    const timeMatch = trimmed.match(HH_MM_SS);

    if (timeMatch) { // If line is time
      saveBlock(currentText, currentTime, result);

      currentTime = nextTime(timeMatch);
      currentText = [];
      continue;
    }
    if (trimmed) // If line is text
      currentText.push(trimmed);
  }

  // Save last Block
  saveBlock(currentText, currentTime, result);

  return result;
}
