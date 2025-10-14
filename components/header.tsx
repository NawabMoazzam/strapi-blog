import dynamic from "next/dynamic";
import Link from "next/link";
// import { ModeToggle } from "./theme-button";
// import { Navbar } from "./navbar";
import { CategoryProps } from "@/lib/types";
import { Category } from "@/lib/types";
import SidePanel from "./side-panel";
import Image from "next/image";
const Navbar = dynamic(() => import("./navbar").then((mod) => mod.Navbar));
const ModeToggle = dynamic(() =>
  import("./theme-button").then((mod) => mod.ModeToggle)
);

// Define Strapi URL
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default async function Header() {
  const { data }: { data: Category[] } = await fetch(
    `${STRAPI_URL}/api/categories?populate=*`
  ).then((res) => res.json());

  const categories: CategoryProps[] = data.map((category: Category) => {
    return {
      title: category.name,
      href: `/category/${category.slug}/1`,
      description: category.description,
    };
  });

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xs bg-muted/30 border-b border-border/40 supports-[backdrop-filter]:bg-muted/30">
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        <Link
          href={"/"}
          className="flex items-center gap-3 text-xl font-bold tracking-tighter hover:text-primary transition-colors"
        >
          <Image
            src={"/logo.png"}
            alt="Logo"
            width={300}
            height={300}
            className="h-10 w-auto rounded-md"
          />
          Strapi Blog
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
