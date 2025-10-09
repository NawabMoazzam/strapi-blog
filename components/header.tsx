import Link from "next/link";
import { ModeToggle } from "./theme-button";
import { Navbar } from "./navbar";
import { CategoryProps } from "./navbar";
import { Category } from "@/lib/types";
import SidePanel from "./side-panel";

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default async function Header() {
  const { data }: { data: Category[] } = await fetch(
    `${STRAPI_URL}/api/categories?populate=*`
  ).then((res) => res.json());

  const categories: CategoryProps[] = data.map((category: Category) => {
    return {
      title: category.name,
      href: `/category/${category.slug}`,
      description: category.description,
    };
  });

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xs bg-background/80 border-b border-border/40 supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        <Link
          href={"/"}
          className="text-xl font-bold tracking-tighter hover:text-primary transition-colors"
        >
          LOGO
        </Link>
        <Navbar categories={categories} />
        <div className="flex items-center gap-2">
          <ModeToggle />
          <SidePanel categories={data} />
        </div>
      </div>
    </header>
  );
}
