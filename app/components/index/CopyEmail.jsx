"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function CopyEmail({ user, domain, tld }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const copy = useCallback(async () => {
    const address = `${user}@${domain}.${tld}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address);
      } else {
        const area = document.createElement("textarea");
        area.value = address;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }

      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {}
  }, [user, domain, tld]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key.toLowerCase() !== "c") return;

      const el = document.activeElement;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable)
      ) {
        return;
      }

      copy();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(timerRef.current);
    };
  }, [copy]);

  return (
    <button
      type="button"
      onClick={copy}
      title="Click or press C to copy email"
      aria-label="Copy email address"
      className="group inline-flex cursor-pointer items-center gap-2.5 rounded-sm bg-transparent p-0 text-left align-baseline text-[inherit] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4e7dff]"
    >
      <span className="font-semibold text-neutral-900 transition-colors duration-200 group-hover:text-[#4e7dff]">
        {user} [at] {domain} [dot] {tld}
      </span>

      <kbd
        aria-live="polite"
        className={`h-6 min-w-6 items-center justify-center rounded-[5px] border border-b-2 border-solid font-mono text-[0.75rem] font-semibold leading-none transition-all duration-150 ${
          copied
            ? "inline-flex border-emerald-300 border-b-emerald-400 bg-emerald-50 px-2 text-emerald-700"
            : "hidden border-neutral-300 border-b-neutral-400/90 bg-neutral-50 px-1.5 text-neutral-700 shadow-[0_1px_1px_rgba(16,24,40,0.08)] group-hover:border-neutral-400 group-hover:bg-white group-hover:text-neutral-900 group-active:translate-y-[1px] group-active:border-b sm:inline-flex"
        }`}
      >
        {copied ? "copied" : "C"}
      </kbd>
    </button>
  );
}
