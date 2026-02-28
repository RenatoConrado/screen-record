import { cn } from '@/lib/functions/utils';

const dateOptions = {
  year: 'numeric',
  month: 'long',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: undefined,
  hourCycle: 'h24'
} as Intl.DateTimeFormatOptions;

export interface MetadataProps {
  id: string,
  url: string,
  title: string,
  createdAt: number | Date,
  description: string;
}

export default function Metadata(
  { id, url, title, description, createdAt }: MetadataProps
) {
  const metadata = [
    {
      label: "Video title",
      value: `${title} - ${new Date(createdAt).toLocaleDateString("en-GB", dateOptions)}`,
    },
    {
      label: "Video description",
      value: description,
    },
    {
      label: "Video id",
      value: id,
    },
    {
      label: "Video url",
      value: url,
    },
  ];

  return (
    <div className='metadata'>
      {metadata.map(({ label, value }, i) =>
        <article key={i}>
          <h2>{label}</h2>
          <p className={cn({ 'text-pink-100 truncate': label === 'url' })}>
            {value}
          </p>
        </article>
      )}
    </div>
  );
}