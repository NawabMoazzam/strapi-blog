import type { Metadata } from "next";
import { Article, Block } from "@/lib/types";
const BlockRenderer = dynamic(() => import('@/components/block-renderer'), {
  ssr: true,
  loading: () => <div className="animate-pulse space-y-4">
    <div className="h-32 bg-muted rounded" />
  </div>
});
import { StrapiImage } from "@/components/strapi-image";
import { Badge } from "@/components/ui/badge";
import dynamic from "next/dynamic";

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data }: { data: Article[] } = await fetch(
    `${STRAPI_URL}/api/articles?populate=*`
  ).then((res) => res.json());
  return data.map(({ slug }) => ({ slug })).slice(0, 30);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;

  // fetch post information
  const { data } = await fetch(
    `${STRAPI_URL}/api/articles/?filters[slug][$eq]=${slug}&populate=*`
  ).then((res) => res.json());

  return {
    title: data[0].title,
    description: data[0].description,
  };
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export default async function BlogPost({ params }: Props) {
  const slug = (await params).slug;

  // fetch post information
  const { data } = await fetch(
    `${STRAPI_URL}/api/articles/?filters[slug][$eq]=${slug}&populate[author][populate]=*&populate[blocks][populate]=*&populate[category][populate]=*&populate[cover][populate]=*`
  ).then((res) => res.json());
  const article = data[0];

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <article>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
          <div className="flex items-center mb-6">
            <div className="relative h-10 w-10 rounded-full overflow-hidden mr-3">
              <StrapiImage
                src={
                  article.author.avatar.url ||
                  "/placeholder.svg?height=50&width=50&query=avatar"
                }
                alt={article.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-medium">{article.author.name}</p>
              <p className="text-sm text-muted-foreground">
                Published on {formatDate(article.publishedAt)}
              </p>
            </div>
            <span className="mx-3 text-gray-300">|</span>
            <Badge
              variant={"default"}
              className="rounded-full px-3 py-1 text-sm"
            >
              {article.category.name}
            </Badge>
          </div>
        </div>

        <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
          <StrapiImage
            src={
              article.cover.url ||
              "/placeholder.svg?height=600&width=1200&query=article cover"
            }
            alt={article.cover.alternativeText || article.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="prose prose-lg max-w-none">
          {article.blocks.map((block: Block, index: number) => (
            <BlockRenderer key={index} block={block} />
          ))}
        </div>
      </article>
    </main>
  );
}
