import { RichTextBlock } from "@/lib/types";
import Markdown from "react-markdown";

export default function RichText({ data }: { data: RichTextBlock }) {
  return (
    <div className="my-8 prose dark:prose-invert">
      <Markdown>{data.body}</Markdown>
    </div>
  );
}
