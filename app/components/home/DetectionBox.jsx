"use client";

import { memo, useEffect, useRef, useState } from "react";
import Avatar from "./avatar";

// Memoised
const MemoAvatar = memo(Avatar);

const GAGS = [
  {
    label: "object : procrastin8r · an · 0.99",
    cls: "class: 0 // human",
    chip: "YOLOv8 // detection: active",
    conf: null,
  },
  {
    label: "object : not an · 0.12",
    cls: "class: ? // imposter",
    chip: "YOLOv8 // wait, who?",
    conf: "12.0",
  },
  {
    label: "object : coffee · 0.87",
    cls: "class: 41 // caffeinated",
    chip: "YOLOv8 // refill needed",
    conf: "87.0",
  },
  {
    label: "object : cat · 0.03",
    cls: "class: 15 // not a cat",
    chip: "YOLOv8 // false alarm",
    conf: "3.0",
  },
  {
    label: "object : bug · 0.99",
    cls: "class: 99 // feature",
    chip: "YOLOv8 // won't fix",
    conf: "99.0",
  },
];

const LOST = {
  label: "object : an · not found",
  cls: "class: ? // where did he go",
  chip: "YOLOv8 // tracking lost",
  conf: "0.0",
};

const DIZZY = {
  label: "object : an · 0.31",
  cls: "class: ? // dizzy",
  chip: "YOLOv8 // recalibrating",
  conf: "31.7",
};

const LINE = "rgba(125,200,240,0.85)";

const BBOX_INSET = "top-[24px] bottom-0 left-[10%] right-[10%]";

export default function DetectionBox() {
  const boxRef = useRef(null);
  const avatarRef = useRef(null);
  const [gagIndex, setGagIndex] = useState(0);
  const [dizzy, setDizzy] = useState(false);
  const [lost, setLost] = useState(false);
  const [conf, setConf] = useState("99.4");
  const [rect, setRect] = useState({ x: 0, y: 0, w: 256, h: 344 });
  const [jitter, setJitter] = useState({ x: 0, y: 0, s: 1 });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const el = boxRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = Math.round(r.left);
      const y = Math.round(r.top);
      const w = Math.round(r.width);
      const h = Math.round(r.height);
      setRect((p) =>
        p.x === x && p.y === y && p.w === w && p.h === h ? p : { x, y, w, h },
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setJitter({
        x: (Math.random() - 0.5) * 3, // ±1.5px
        y: (Math.random() - 0.5) * 3,
        s: 1 + (Math.random() - 0.5) * 0.012, // ±0.6%
      });
    }, 900);
    return () => clearInterval(id);
  }, []);

  // Watch for the avatar's own dizzy message appearing/disappearing
  useEffect(() => {
    const el = avatarRef.current;
    if (!el) return;
    const check = () => setDizzy(!!el.querySelector(".avatar-message"));
    const observer = new MutationObserver(check);
    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const out = () => setLost(true);
    const back = () => setLost(false);
    root.addEventListener("mouseleave", out);
    root.addEventListener("mouseenter", back);
    return () => {
      root.removeEventListener("mouseleave", out);
      root.removeEventListener("mouseenter", back);
    };
  }, []);

  // Confidence jitter
  useEffect(() => {
    const id = setInterval(() => {
      setConf((98 + Math.random() * 1.9).toFixed(1));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  const next = () => setGagIndex((i) => (i + 1) % GAGS.length);

  const gag = GAGS[gagIndex];
  let view;
  if (dizzy) view = DIZZY;
  else if (lost) view = LOST;
  else view = { ...gag, conf: gag.conf ?? conf };

  // Numbers shown = measured tightened box + current wobble
  const shown = {
    x: rect.x + Math.round(jitter.x),
    y: rect.y + Math.round(jitter.y),
    w: Math.round(rect.w * jitter.s),
    h: Math.round(rect.h * jitter.s),
  };

  return (
    <div className="flex w-full max-w-[320px] flex-col">
      <div
        role="button"
        tabIndex={0}
        aria-label="Run detection again"
        onClick={next}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            next();
          }
        }}
        className="relative flex w-full cursor-pointer select-none justify-center pb-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b82b8]"
      >
        <span
          ref={boxRef}
          aria-hidden="true"
          className={`pointer-events-none absolute ${BBOX_INSET}`}
        />

        <div
          aria-hidden="true"
          style={{
            borderColor: LINE,
            transform: `translate(${jitter.x}px, ${jitter.y}px) scale(${jitter.s})`,
          }}
          className={`pointer-events-none absolute ${BBOX_INSET} rounded-tl-[3px] rounded-tr-[3px] rounded-bl-[3px] rounded-br-none border-[1.5px] border-solid transition-transform duration-[700ms] ease-out`}
        >
          <span
            style={{ borderColor: LINE }}
            className="absolute right-[-1.5px] top-full whitespace-nowrap rounded-b-[3px] border-[1.5px] border-t-0 border-solid bg-[rgba(125,200,240,0.18)] px-2.5 py-0.5 font-mono text-[0.7rem] font-medium leading-tight text-[#1d4f73]"
          >
            {view.label}
          </span>
        </div>

        <div ref={avatarRef} className="contents">
          <MemoAvatar />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-9 flex w-full flex-col gap-1.5 px-[10%] font-mono text-[0.64rem] leading-tight tabular-nums text-neutral-600"
      >
        <div className="flex w-full items-baseline justify-between gap-2 whitespace-nowrap">
          <span>
            [x:{shown.x}, y:{shown.y}, w:{shown.w}, h:{shown.h}]
          </span>
          <span className="shrink-0">conf: {view.conf}%</span>
        </div>

        <span className="text-left">{view.cls}</span>

        <span className="mt-1.5 self-end rounded-lg border border-solid border-neutral-200 bg-white px-2.5 py-1 text-[0.65rem] text-neutral-600">
          {view.chip}
        </span>
      </div>
    </div>
  );
}
