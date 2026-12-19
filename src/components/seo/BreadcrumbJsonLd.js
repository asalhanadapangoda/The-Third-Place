"use client";

import { usePathname } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schema";

const LABELS = {
  story: "Our Story",
  menu: "Menu",
  events: "Events",
  space: "Space",
  gallery: "Gallery",
  contact: "Contact",
};

function titleCase(slug) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** BreadcrumbList derived from the URL; rendered in SSR HTML so crawlers see it. */
export default function BreadcrumbJsonLd() {
  const pathname = usePathname() || "/";
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const items = [{ name: "Home", path: "/" }];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    items.push({
      name: i === 0 ? LABELS[seg] || titleCase(seg) : titleCase(seg),
      path: acc,
    });
  });

  return <JsonLd data={breadcrumbSchema(items)} />;
}
