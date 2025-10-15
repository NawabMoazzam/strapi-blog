import { RichTextBlock } from "@/lib/types";
import dynamic from 'next/dynamic';

const ReactMarkdown = dynamic(() => import('react-markdown'), {
  ssr: true,
  loading: () => <div className="animate-pulse h-32 bg-muted rounded" />
});

export default function RichText({ data }: { data: RichTextBlock }) {
  return (
    <div className="my-8 prose dark:prose-invert">
      <ReactMarkdown>{data.body}</ReactMarkdown>
    </div>
  );
}
