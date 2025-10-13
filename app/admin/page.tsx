"use client";
import { useRouter } from "nextjs-toploader/app";

export default function Admin() {
  const router = useRouter();
  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL!;
  router.push(`${STRAPI_URL}/admin`);
}
