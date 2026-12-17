import Image from "next/image";
import type { BlogBlock } from "@/lib/content";

const captionClass = "mt-3 text-sm leading-relaxed text-slate-500";

export function BlogBlockView({ block }: { block: BlogBlock }) {
  if (typeof block === "string") {
    return <p className="text-base leading-relaxed text-slate-700">{block}</p>;
  }

  switch (block.type) {
    case "heading":
      return (
        <h2 className="pt-6 text-2xl font-semibold leading-snug tracking-tight text-blue-950">{block.text}</h2>
      );
    case "list":
      return (
        <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 marker:text-blue-600">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <figure className="rounded-2xl bg-slate-50 p-6">
          <blockquote className="text-lg font-medium leading-relaxed text-blue-950">«{block.text}»</blockquote>
          <figcaption className={captionClass}>{block.source}</figcaption>
        </figure>
      );
    case "image":
      return (
        <figure className="py-4">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              sizes="(min-width: 1024px) 48rem, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className={captionClass}>{block.caption}</figcaption>
        </figure>
      );
    case "video":
      return (
        <figure className="py-4">
          <div className="aspect-video overflow-hidden rounded-2xl bg-blue-950">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}?rel=0`}
              title={block.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <figcaption className={captionClass}>{block.caption}</figcaption>
        </figure>
      );
  }
}
