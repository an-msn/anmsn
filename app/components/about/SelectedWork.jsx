"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { cardCls, labelCls, textLinkCls } from "./styles";
import { projects } from "../../../data/projects";
import { articles } from "../../../data/articles";

const AUTOPLAY_MS = 4500;
const INDEX_PATH = "/shelf";
const VIDEO_EXT = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;
const GIF_EXT = /\.gif(\?.*)?$/i;

const HANDPICKED = [
  { source: "projects", slug: "stride-cv-telemetry-engine" },
  { source: "projects", slug: "frep-browser-extension" },
  { source: "articles", slug: "manim-animations" },
];

const DATA_SOURCES = { projects, articles };

const selectedItems = HANDPICKED.map(({ source, slug }) => {
  const match = (DATA_SOURCES[source] || []).find(
    (entry) => entry.slug === slug,
  );
  return match ? { ...match, _source: source } : null;
}).filter(Boolean);

export default function SelectedWork() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = selectedItems.length;

  useEffect(() => {
    if (total <= 1 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [index, paused, total]);

  if (total === 0) return null;

  return (
    <article
      className={cardCls}
      aria-label="Selected work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className={labelCls}>On the Desk</h2>

        {total > 1 && (
          <div
            className="flex items-center gap-0.5"
            role="tablist"
            aria-label="Selected items"
          >
            {selectedItems.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={`${item._source}-${item.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show item ${i + 1}: ${item.title}`}
                  onClick={() => setIndex(i)}
                  className="group flex h-6 cursor-pointer items-center justify-center rounded-full bg-transparent px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      active
                        ? "w-4 bg-neutral-900"
                        : "w-1.5 bg-neutral-300 group-hover:bg-neutral-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div
        className="-mx-1 overflow-hidden"
        aria-live={paused ? "polite" : "off"}
      >
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {selectedItems.map((item, i) => {
            const active = i === index;
            const videoSrc =
              item.video ||
              (VIDEO_EXT.test(item.image || "") ? item.image : null);
            const imageSrc = !videoSrc && item.image ? item.image : null;
            const hasMedia = Boolean(videoSrc || imageSrc);
            const posterSrc =
              item.video && item.image && !VIDEO_EXT.test(item.image)
                ? item.image
                : undefined;
            const isGif = Boolean(imageSrc && GIF_EXT.test(imageSrc));
            const blurb = item.summary || item.description;

            return (
              <div
                key={`${item._source}-${item.slug}`}
                aria-hidden={!active}
                className={`flex w-full shrink-0 flex-col gap-3.5 px-1 transition-opacity duration-300 sm:flex-row sm:items-stretch sm:gap-5 ${
                  active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {hasMedia && (
                  <div className="relative h-[150px] w-full shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:h-auto sm:min-h-[132px] sm:w-[195px]">
                    {videoSrc ? (
                      <video
                        src={videoSrc}
                        poster={posterSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label={item.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={imageSrc}
                        alt={item.title}
                        fill
                        unoptimized={isGif}
                        sizes="(min-width: 640px) 195px, 100vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                )}

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-[1.15rem] font-semibold leading-snug text-neutral-900">
                      {item.title}
                    </h3>
                    {blurb && (
                      <p className="mb-3 mt-1.5 line-clamp-4 text-[0.95rem] leading-normal text-neutral-600">
                        {blurb}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`${INDEX_PATH}#${item.slug}`}
                    tabIndex={active ? 0 : -1}
                    className={`group w-fit ${textLinkCls}`}
                  >
                    View more
                    <LuArrowRight
                      aria-hidden="true"
                      className="text-base transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
