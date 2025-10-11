import { Article, Category } from "@/lib/types";
import type { MetadataRoute } from "next";

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categories = await fetch(`${STRAPI_URL}/api/categories`).then((res) =>
    res.json()
  );
  const articles = await fetch(`${STRAPI_URL}/api/articles`).then((res) =>
    res.json()
  );

  const categoriesSitmap = [];

  for (const category of categories.data as Category[]) {
    // Get total pages for this category
    const paginationData = await fetch(
      `${STRAPI_URL}/api/articles?filters[category][slug][$eq]=${category.slug}&pagination[pageSize]=3`
    ).then((res) => res.json());

    const totalPages = paginationData.meta.pagination.pageCount;

    // Generate paths for each page of the category
    for (let page = 1; page <= totalPages; page++) {
      categoriesSitmap.push({
        url: `${BASE_URL}/category/${category.slug}/${page.toString()}`,
        lastModified: `${category.updatedAt}`,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  const articlesSitmap = articles.data.map((article: Article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: `${article.updatedAt}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: `${BASE_URL}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    ...categoriesSitmap,
    ...articlesSitmap,
  ];
}
