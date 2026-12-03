import data from "../../content/wp-pages.json";
import { formatBlogHtml } from "./blog-html";

export type WpPageCopy = {
  sourceUrl: string;
  wpPath: string;
  title: string;
  html: string;
  charCount: number;
  wordCount: number;
};

const pages = (data as { pages: Record<string, WpPageCopy> }).pages;

export function getWpPageCopy(path: string): WpPageCopy | null {
  return pages[path] ?? null;
}

export function recoveredHtml(path: string): string {
  const page = getWpPageCopy(path);
  if (!page?.html) return "";
  let html = page.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, "");
  return formatBlogHtml(html).html;
}
