import dynamic from "next/dynamic";

const Sheet = dynamic(() =>
  import("@/components/ui/sheet").then((mod) => mod.Sheet)
);
const SheetContent = dynamic(() =>
  import("@/components/ui/sheet").then((mod) => mod.SheetContent)
);
const SheetDescription = dynamic(() =>
  import("@/components/ui/sheet").then((mod) => mod.SheetDescription)
);
const SheetHeader = dynamic(() =>
  import("@/components/ui/sheet").then((mod) => mod.SheetHeader)
);
const SheetTitle = dynamic(() =>
  import("@/components/ui/sheet").then((mod) => mod.SheetTitle)
);
const SheetTrigger = dynamic(() =>
  import("@/components/ui/sheet").then((mod) => mod.SheetTrigger)
);

const Collapsible = dynamic(() =>
  import("@/components/ui/collapsible").then((mod) => mod.Collapsible)
);
const CollapsibleContent = dynamic(() =>
  import("@/components/ui/collapsible").then((mod) => mod.CollapsibleContent)
);
const CollapsibleTrigger = dynamic(() =>
  import("@/components/ui/collapsible").then((mod) => mod.CollapsibleTrigger)
);
import {
  ChevronDownIcon,
  ContactIcon,
  FileUserIcon,
  HomeIcon,
  MenuIcon,
  MousePointerClickIcon,
} from "lucide-react";
import { Category } from "@/lib/types";
import Link from "next/link";

export default async function SidePanel({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <Sheet>
      <SheetTrigger className="hover:opacity-75 transition-opacity sm:hidden">
        <MenuIcon className="h-5 w-5" />
      </SheetTrigger>
      <SheetContent className="w-[320px] p-0">
        <div className="h-full flex flex-col">
          {/* Header with decorative background */}
          <div className="relative overflow-hidden px-6 py-8 border-b bg-primary/5">
            <div className="absolute inset-0 w-full h-full opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:6px_6px] animate-[grain_8s_steps(10,end)_infinite]" />
            </div>
            <SheetHeader>
              <SheetTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                Navigation
              </SheetTitle>
              <SheetDescription className="text-foreground/60">
                Explore our content and categories
              </SheetDescription>
            </SheetHeader>
          </div>

          {/* Navigation content with subtle background */}
          <nav className="flex-1 space-y-1 p-3 overflow-y-auto bg-muted/30">
            {/* Home Link */}
            <div className="px-1">
              <Link
                href="/"
                className="flex items-center gap-3 text-foreground/60 hover:text-foreground px-4 py-3 rounded-lg hover:bg-primary/5 transition-all group relative overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <HomeIcon className="h-4 w-4 text-primary/60" />
                <span className="font-medium">Home</span>
              </Link>
            </div>

            {/* Categories Section */}
            <Collapsible defaultOpen className="space-y-1 mt-1">
              <div className="px-1">
                <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-3 rounded-lg hover:bg-primary/5 transition-all group relative overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="font-medium flex items-center gap-3 text-foreground/60 group-hover:text-foreground">
                    <MousePointerClickIcon className="h-4 w-4 text-primary/60" />
                    Categories
                  </span>
                  <ChevronDownIcon className="h-4 w-4 text-primary/60 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
              </div>
              <CollapsibleContent className="space-y-1">
                <div className="pl-4 pr-1">
                  {categories.map((category) => (
                    <Link
                      key={category.name}
                      href={`/category/${category.slug}/1`}
                      className="flex items-center px-4 py-2 text-sm text-foreground/60 hover:text-foreground rounded-lg hover:bg-primary/5 transition-all group relative overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="relative">{category.name}</span>
                    </Link>
                  ))}
                </div>
              </CollapsibleContent>
            </Collapsible>

            {/* About Link */}
            <div className="px-1">
              <Link
                href="/about"
                className="flex items-center gap-3 text-foreground/60 hover:text-foreground px-4 py-3 rounded-lg hover:bg-primary/5 transition-all group relative overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <FileUserIcon className="h-4 w-4 text-primary/60" />
                <span className="font-medium">About</span>
              </Link>
            </div>

            {/* Contact Link */}
            <div className="px-1">
              <Link
                href="/about"
                className="flex items-center gap-3 text-foreground/60 hover:text-foreground px-4 py-3 rounded-lg hover:bg-primary/5 transition-all group relative overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <ContactIcon className="h-4 w-4 text-primary/60" />
                <span className="font-medium">Contact</span>
              </Link>
            </div>
          </nav>

          {/* Footer with gradient border */}
          <div className="relative px-6 py-4 mt-auto border-t bg-muted/30">
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
            <p className="text-xs text-center text-muted-foreground">
              © 2025 Your Blog. All rights reserved.
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
