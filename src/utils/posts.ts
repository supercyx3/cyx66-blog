import type { CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

export function isPublished(post: Post) {
  return import.meta.env.DEV || !post.data.draft;
}

export function sortPosts(posts: Post[]) {
  return [...posts].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function readingTime(body = "") {
  const text = body.replace(/```[\s\S]*?```/g, "").replace(/\s/g, "");
  return Math.max(1, Math.ceil(text.length / 400));
}

export function tagHref(tag: string) {
  return `/tags/${encodeURIComponent(tag)}/`;
}

export function postHref(post: Post) {
  return `/blog/${post.id}/`;
}
