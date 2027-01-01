"use client";

import { useState } from "react";
import Image from "next/image";
import { LuActivity, LuChevronDown } from "react-icons/lu";

const cardCls =
  "rounded-2xl border border-solid border-neutral-200/70 bg-white " +
  "shadow-[0_1px_2px_rgba(16,24,40,0.02)]";

const titleCls = "text-[1.25rem] font-semibold leading-[1.4] text-neutral-900";
const bodyCls = "text-[1.125rem] leading-[1.65] text-neutral-800";

function MediaBlock({ items }) {
  if (!items || items.length === 0) return null;

  const images = items.filter((m) => m.type === "image");
  const videos = items.filter((m) => m.type === "video");

  return (
    <div className="mt-6 space-y-10">
      {/* Images  */}
      {images.length > 0 && (
        <div className="flex flex-col gap-10">
          {images.map((img) => (
            <figure key={img.title} className="flex flex-col">
              <div className="w-full overflow-hidden rounded-xl border border-solid border-neutral-200/80 bg-white">
                {img.src ? (
                  <Image
                    src={img.src}
                    alt={img.title}
                    width={0}
                    height={0}
                    sizes="(min-width: 1120px) 1040px, 100vw"
                    quality={95}
                    className="block h-auto w-full"
                  />
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 p-6 text-center">
                    <LuActivity
                      aria-hidden="true"
                      className="text-[1.4rem] text-neutral-400"
                    />
                    <span className="text-[0.9rem] text-neutral-500">
                      {img.placeholder || "Image slot"}
                    </span>
                  </div>
                )}
              </div>

              <figcaption className={`mt-3 ${bodyCls}`}>
                <strong className="font-semibold text-neutral-900">
                  {img.title}:
                </strong>{" "}
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Videos*/}
      {videos.length > 0 && (
        <div className="flex flex-col gap-10">
          {videos.map((video) => (
            <figure key={video.title} className="flex flex-col">
              <div className="overflow-hidden rounded-xl bg-neutral-950">
                <video
                  controls
                  playsInline
                  preload={video.poster ? "none" : "metadata"}
                  poster={video.poster || undefined}
                  className="aspect-video w-full object-contain"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support HTML5 video playback.
                </video>
              </div>

              <figcaption className={`mt-3 ${bodyCls}`}>
                <strong className="font-semibold text-neutral-900">
                  {video.title}:
                </strong>{" "}
                {video.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

export default function StrideWalkthrough({ parts }) {
  const [openIds, setOpenIds] = useState([]);
  const allOpen = openIds.length === parts.length;

  const togglePart = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : parts.map((p) => p.id));
  };

  return (
    <section aria-label="Technical walkthrough" className="mb-12">
      <div className="mb-3 flex justify-end px-1">
        <button
          type="button"
          onClick={toggleAll}
          className="cursor-pointer bg-transparent p-0 text-[0.95rem] font-medium text-[#4e7dff] transition-colors duration-200 hover:text-neutral-900"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {parts.map((part) => {
          const isOpen = openIds.includes(part.id);
          const panelId = `stride-panel-${part.id}`;
          const btnId = `stride-btn-${part.id}`;

          return (
            <div key={part.id} className={`${cardCls} overflow-hidden`}>
              {/* Collapsible Header */}
              <h2 className="m-0">
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => togglePart(part.id)}
                  className="group flex w-full cursor-pointer items-start justify-between gap-4 bg-transparent p-5 text-left transition-colors duration-200 hover:bg-neutral-50/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4e7dff] sm:items-center sm:px-7 sm:py-6"
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[1.25rem] font-semibold leading-[1.4] text-[#4e7dff] transition-colors duration-200 group-hover:text-neutral-900">
                      {part.shortTitle}
                    </span>

                    <p className={`mt-1.5 font-normal ${bodyCls}`}>
                      {part.summary}
                    </p>
                  </div>

                  <LuChevronDown
                    aria-hidden="true"
                    className={`mt-1 shrink-0 text-[1.3rem] text-neutral-500 transition-transform duration-200 sm:mt-0 ${
                      isOpen ? "rotate-180 text-[#4e7dff]" : ""
                    }`}
                  />
                </button>
              </h2>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-5 pb-8 pt-2 sm:px-7 sm:pb-10"
                >
                  <div className="space-y-9">
                    {part.sections.map((section) => (
                      <div key={section.num}>
                        <h3 className={titleCls}>
                          <span className="mr-2 text-[#4e7dff]">
                            {section.num}.
                          </span>
                          {section.heading}
                        </h3>

                        {section.intro && (
                          <p className={`mt-3 ${bodyCls}`}>{section.intro}</p>
                        )}

                        {section.bullets && (
                          <ul className={`mt-4 space-y-3 ${bodyCls}`}>
                            {section.bullets.map((bullet) => (
                              <li
                                key={bullet.label}
                                className="flex items-start gap-2.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                                />
                                <span>
                                  <strong className="font-semibold text-neutral-900">
                                    {bullet.label}:
                                  </strong>{" "}
                                  {bullet.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.numbered && (
                          <ol className={`mt-4 space-y-3 ${bodyCls}`}>
                            {section.numbered.map((item, idx) => (
                              <li
                                key={item.label}
                                className="flex items-start gap-2.5"
                              >
                                <span className="shrink-0 font-semibold text-neutral-900">
                                  {idx + 1}.
                                </span>
                                <span>
                                  <strong className="font-semibold text-neutral-900">
                                    {item.label}:
                                  </strong>{" "}
                                  {item.text}
                                </span>
                              </li>
                            ))}
                          </ol>
                        )}

                        {section.formulas && (
                          <div className="mt-4 overflow-x-auto border-0 border-l-2 border-solid border-neutral-300 pl-4 font-mono text-[0.95rem] leading-[1.85] text-neutral-800">
                            {section.formulas.map((line, i) => (
                              <div key={i} className="whitespace-pre">
                                {line}
                              </div>
                            ))}
                          </div>
                        )}

                        {section.table && (
                          <div className="mt-5 overflow-x-auto">
                            <table className="w-full min-w-[560px] border-collapse text-left text-[1.05rem] text-neutral-800">
                              <thead>
                                <tr className="border-0 border-b border-solid border-neutral-300">
                                  {section.table.headers.map((header) => (
                                    <th
                                      key={header}
                                      className="px-3 py-2.5 font-semibold text-neutral-900"
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {section.table.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="border-0 border-b border-solid border-neutral-200/80 last:border-b-0"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`whitespace-pre-line px-3 py-3 align-top leading-[1.6] ${
                                          cIdx === 0
                                            ? "font-semibold text-neutral-900"
                                            : ""
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {section.codeBlocks && (
                          <div className="mt-4 space-y-5">
                            {section.codeBlocks.map((block) => (
                              <div key={block.label}>
                                <p className={`mb-2 ${bodyCls}`}>
                                  {block.label}
                                </p>
                                <pre className="overflow-x-auto rounded-xl bg-neutral-950 p-4 font-mono text-[0.9rem] leading-[1.7] text-neutral-100">
                                  <code>{block.code}</code>
                                </pre>
                              </div>
                            ))}
                          </div>
                        )}

                        <MediaBlock items={section.media} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
