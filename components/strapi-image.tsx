import Image from "next/image";

interface StrapiImageProps {
  src: string;
  alt: string | null;
  className?: string;
  [key: string]: string | number | boolean | undefined | null;
  priority?: boolean;
}

function getStrapiURL() {
  return process.env.NEXT_PUBLIC_STRAPI_URL;
}

export function getStrapiMedia(url: string | null) {
  if (url == null) return null;
  if (url.startsWith("data:")) return url;
  if (url.startsWith("http") || url.startsWith("//")) return url;
  return getStrapiURL() + url;
}

export function StrapiImage({
  src,
  alt,
  className,
  priority = false,
  ...rest
}: Readonly<StrapiImageProps>) {
  const imageUrl = getStrapiMedia(src);
  if (!imageUrl) return null;

  return (
    <Image
      src={imageUrl}
      alt={alt || "No alt text provided."}
      className={className}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      quality={85}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      {...rest}
    />
  );
}
