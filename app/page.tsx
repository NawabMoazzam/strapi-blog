import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Article, Category } from "@/lib/types";
import { StrapiImage } from "@/components/strapi-image";
import { Clock3 } from "lucide-react";

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

async function getLatestArticles(): Promise<Article[]> {
  const res = await fetch(
    `${STRAPI_URL}/api/articles?populate=*&sort=publishedAt:desc&pagination[limit]=10`
  );
  const data = await res.json();
  return data.data;
}

async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${STRAPI_URL}/api/categories?populate=*`);
  const data = await res.json();
  return data.data;
}

export default async function Home() {
  const [articles, categories] = await Promise.all([
    getLatestArticles(),
    getCategories(),
  ]);

  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  return (
    <main className="flex-1 bg-muted/30">
      {/* Featured Article Hero */}
      <section className="relative border-b">
        <div className="mx-auto w-full max-w-7xl px-5 py-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl lg:aspect-[1/1]">
              <StrapiImage
                src={featuredArticle.cover.url}
                alt={featuredArticle.title}
                fill
                priority={true}
                loading="eager"
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center gap-6">
              <div className="flex items-center gap-3">
                <Link
                  href={`/category/${featuredArticle.category.slug}/1`}
                  className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                >
                  {featuredArticle.category.name}
                </Link>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock3 className="h-4 w-4" />
                  {new Date(featuredArticle.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight lg:text-4xl xl:text-5xl">
                {featuredArticle.title}
              </h1>
              <p className="text-lg text-muted-foreground">
                {featuredArticle.description}
              </p>
              <div className="flex items-center gap-4">
                <Button asChild>
                  <Link href={`/blog/${featuredArticle.slug}`}>
                    Read Article
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="border-b">
        <div className="mx-auto w-full max-w-7xl px-5 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Popular Topics</h2>
            {/* <Button variant="ghost" asChild className="group">
              <Link href="/blog" className="flex items-center gap-2">
                View All Topics
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button> */}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}/1`}
                className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-gradient-to-br from-primary/80 to-primary"
              >
                <div className="absolute inset-0 bg-black/30 transition-opacity group-hover:opacity-0" />
                <div className="absolute inset-0 p-4 flex items-center justify-center">
                  <h3 className="text-lg font-semibold text-white text-center group-hover:scale-110 transition-transform">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Grid */}
      <section>
        <div className="mx-auto w-full max-w-7xl px-5 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Latest Articles</h2>
            {/* <Button variant="ghost" asChild className="group">
              <Link href="/blog" className="flex items-center gap-2">
                View All Articles
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button> */}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherArticles.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group flex flex-col gap-4"
              >
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted">
                  <StrapiImage
                    src={article.cover.url}
                    alt={article.title}
                    width={600}
                    height={340}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {article.category.name}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock3 className="h-3 w-3" />
                      {new Date(article.publishedAt).toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric", year: "numeric" }
                      )}
                    </span>
                  </div>
                  <h3 className="line-clamp-2 text-xl font-semibold group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {article.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-3xl px-5 py-16 text-center">
          <h2 className="mb-4 text-2xl font-bold">Stay in the Know</h2>
          <p className="mb-8 text-muted-foreground">
            Subscribe to our newsletter for weekly updates on the latest stories
            and insights.
          </p>
          <form className="flex gap-2 sm:mx-auto sm:max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg border bg-background px-4 py-2"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </main>
  );
}
