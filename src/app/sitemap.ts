import type { MetadataRoute } from "next";
import { fitnessGymPath, services } from "@/lib/content";
import { getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { team } from "@/lib/team";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...["/", "/blog/", "/quote/", "/client-center/", "/privacy/", "/team/", fitnessGymPath, ...team.map(member => `/team/${member.slug}/`), ...services.map(s => `/insurance/${s.slug}/`)].map(path => ({ url: absoluteUrl(path) })), ...getPosts().map(post => ({ url: absoluteUrl(`/blog/${post.slug}/`), lastModified: post.updated }))];
}
