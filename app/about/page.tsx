import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon, CodeIcon, MonitorIcon, ServerIcon } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="flex-1 bg-muted/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b">
        <div className="mx-auto w-full max-w-7xl px-5 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative aspect-square w-full max-w-lg mx-auto lg:mx-0">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/0 animate-pulse" />
              <div className="absolute inset-0 rounded-3xl border backdrop-blur-3xl" />
              <Image
                src="/profile.jpg"
                alt="Profile Picture"
                fill
                className="object-cover rounded-3xl p-3"
                priority
              />
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">
                  Hi, I&apos;m{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
                    Nawab Moazzam
                  </span>
                </h1>
                <p className="text-xl font-medium text-muted-foreground">
                  Full Stack Web Developer
                </p>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a passionate web developer with 5 years of experience in creating modern, 
                responsive, and user-friendly applications. I specialize in React, Next.js, 
                Node.js, and modern web technologies.
              </p>
              <div className="flex items-center gap-4">
                <Button asChild>
                  <Link href="https://wa.me/+923026889246" className="gap-2">
                    <MailIcon className="h-4 w-4" />
                    Contact Me
                  </Link>
                </Button>
                {/* <div className="flex items-center gap-3">
                  <Button variant="ghost" size="icon" asChild className="rounded-full">
                    <Link href="https://github.com/yourusername" target="_blank">
                      <GithubIcon className="h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="rounded-full">
                    <Link href="https://linkedin.com/in/yourusername" target="_blank">
                      <LinkedinIcon className="h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="rounded-full">
                    <Link href="https://twitter.com/yourusername" target="_blank">
                      <TwitterIcon className="h-5 w-5" />
                    </Link>
                  </Button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-b">
        <div className="mx-auto w-full max-w-7xl px-5 py-20">
          <h2 className="text-3xl font-bold mb-12 text-center">What I Do</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-shadow">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              <div className="relative flex flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <MonitorIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Frontend Development</h3>
                <p className="text-muted-foreground">
                  Creating responsive, accessible, and performant user interfaces using 
                  React, Next.js, and modern CSS frameworks.
                </p>
                <ul className="flex flex-wrap gap-2 text-sm">
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">React</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">Next.js</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">TypeScript</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">Tailwind</li>
                </ul>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-shadow">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              <div className="relative flex flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <ServerIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Backend Development</h3>
                <p className="text-muted-foreground">
                  Building scalable APIs and server-side applications with Node.js, 
                  Express, and various databases.
                </p>
                <ul className="flex flex-wrap gap-2 text-sm">
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">Node.js</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">Express</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">MongoDB</li>
                </ul>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover:shadow-lg transition-shadow">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
              <div className="relative flex flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <CodeIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Development Tools</h3>
                <p className="text-muted-foreground">
                  Utilizing modern development tools and practices for efficient and 
                  maintainable code.
                </p>
                <ul className="flex flex-wrap gap-2 text-sm">
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">Git</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">Github</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">SEO</li>
                  <li className="rounded-full bg-primary/10 px-3 py-1 text-primary">API</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Together Section */}
      <section>
        <div className="mx-auto w-full max-w-3xl px-5 py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Let&apos;s Work Together</h2>
          <p className="text-lg text-muted-foreground mb-8">
            I&apos;m always interested in hearing about new projects and opportunities. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <Button size="lg" asChild>
            <Link href="https://wa.me/+923026889246" className="gap-2">
              <MailIcon className="h-4 w-4" />
              Get in Touch
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}