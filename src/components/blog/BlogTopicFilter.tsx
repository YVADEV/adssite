"use client";

import { useMemo, useState } from "react";

import { BlogCard } from "@/components/blog/BlogCard";
import type { BlogPost } from "@/lib/blog";

const TOPICS = [
  { id: "all", label: "Toate", match: /.*/ },
  { id: "implant", label: "Implanturi", match: /implant|aditie|adiție|sinus|all-on/i },
  { id: "orto", label: "Ortodonție", match: /aparat|aligner|gutier|ortod/i },
  { id: "preventie", label: "Prevenție", match: /tartru|igien|profilax/i },
  { id: "canal", label: "Tratamente de canal", match: /canal|endodont|obtura/i },
] as const;

export function BlogTopicFilter({ posts }: { posts: BlogPost[] }) {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]["id"]>("all");
  const visible = useMemo(() => {
    const selected = TOPICS.find((item) => item.id === topic) ?? TOPICS[0];
    if (selected.id === "all") return posts;
    return posts.filter((post) => selected.match.test(`${post.title} ${post.excerpt} ${post.tags.join(" ")}`));
  }, [posts, topic]);

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2">
        {TOPICS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTopic(item.id)}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] font-semibold ${
              topic === item.id ? "border-[color:var(--ads-accent)] bg-[color:var(--ads-accent)] text-black" : "border-white/20 bg-transparent text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post) => (
          <BlogCard key={post.slug} post={post} headingLevel="h3" />
        ))}
      </div>
    </>
  );
}
