import { Article, Category } from "@/lib/types";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data }: { data: Category[] } = await fetch(
    `${STRAPI_URL}/api/categories`
  ).then((res) => res.json());
  return data.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const slug = (await params).slug;

  const { data } = await fetch(
    `${STRAPI_URL}/api/categories?filters[slug][$eq]=${slug}`
  ).then((res) => res.json());

  return {
    title: data[0].name,
    description: data[0].description,
  };
}

const linkClass =
  "transition-all duration-500 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full";

export default async function BlogsPage({ params }: Props) {
  const slug = (await params).slug;
  const { data } = await fetch(
    `${STRAPI_URL}/api/articles?filters[category][slug][$eq]=${slug}&populate=*`
  ).then((res) => res.json());
  const articles: Article[] = data;

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Explore all categories of our platform
      </h1>
      <div>
        <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Card
              key={article.id}
              className="bg-background shadow-md rounded-lg overflow-hidden"
            >
              <CardHeader>
                <Image
                  className="w-full h-48 object-cover rounded-md"
                  src={STRAPI_URL + article.cover.url}
                  alt={article.title}
                  width={180}
                  height={38}
                  priority
                />
              </CardHeader>
              <CardContent>
                <Link href={`/blog/${article.slug}`}>
                  <h2 className={`text-lg font-bold mb-2 w-fit ${linkClass}`}>
                    {article.title}
                  </h2>
                </Link>
                <p className="text-foreground">{article.description}</p>
              </CardContent>
              <CardFooter className="text-sm text-muted-foreground">
                Published: {formatDate(article.publishedAt)}
              </CardFooter>
            </Card>
          ))}
        </article>
      </div>
    </div>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
