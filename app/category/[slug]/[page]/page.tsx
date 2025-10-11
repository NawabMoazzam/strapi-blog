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
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

type Props = {
  params: Promise<{ slug: string; page: number }>;
};

export async function generateStaticParams() {
  // First, fetch all categories
  const categoriesRes = await fetch(`${STRAPI_URL}/api/categories`);
  const categoriesData = await categoriesRes.json();
  const categories = categoriesData.data;

  // Then, for each category, fetch the total number of articles
  const params = [];

  for (const category of categories) {
    const articlesRes = await fetch(
      `${STRAPI_URL}/api/articles?filters[category][slug][$eq]=${category.attributes.slug}&pagination[pageSize]=3`
    );
    const articlesData = await articlesRes.json();
    const totalPages = Math.ceil(articlesData.meta.pagination.total / 6);

    // Generate params for each page of each category
    for (let page = 1; page <= totalPages; page++) {
      params.push({
        slug: category.attributes.slug,
        page: page.toString(),
      });
    }
  }

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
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
  const page = Number((await params).page);

  const data = await fetch(
    `${STRAPI_URL}/api/articles?filters[category][slug][$eq]=${slug}&populate=*&pagination[page]=${page}&pagination[pageSize]=3`
  ).then((res) => res.json());
  const articles: Article[] = data.data;

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Explore our Amazing Work
      </h1>
      <div>
        {articles.length <= 0 && (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">X</EmptyMedia>
              <EmptyTitle>No Articles Yet</EmptyTitle>
              <EmptyDescription>
                No articles has been created fo this category. Try exploring
                other categories or articles.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent></EmptyContent>
          </Empty>
        )}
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
      <Pagination className="mt-3">
        <PaginationContent>
          {page != 1 && (
            <PaginationItem>
              <PaginationPrevious href={`/category/${slug}/${page - 1}`} />
            </PaginationItem>
          )}
          {Array.from({ length: data.meta.pagination.pageCount }).map(
            (_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  isActive={page === i + 1 ? true : false}
                  href={`/category/${slug}/${i + 1}`}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            )
          )}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          {!(page >= data.meta.pagination.pageCount) && (
            <PaginationItem>
              <PaginationNext href={`/category/${slug}/${page + 1}`} />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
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
