import Link from "next/link";
import { LuArrowLeft, LuGitBranch, LuTarget } from "react-icons/lu";
import StrideWalkthrough from "./StrideWalkthrough";
import { strideMainVideo, strideRepo, walkthroughParts } from "./strideData";

const cardCls =
  "rounded-2xl border border-solid border-neutral-200/70 bg-white " +
  "shadow-[0_1px_2px_rgba(16,24,40,0.02)]";

export default function StridePage() {
  return (
    <div data-dotted-page="" className="min-h-screen w-full">
      {/* Top bar */}
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-6 pt-8 sm:pt-10">
        <Link
          href="/index"
          className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-neutral-600 transition-colors duration-200 hover:text-[#4e7dff]"
        >
          <LuArrowLeft aria-hidden="true" className="text-[1rem]" />
          <span>Back to Index</span>
        </Link>

        <p className="text-[0.9rem] text-neutral-600">03/ Shelf / STRIDE</p>
      </div>

      {/* Main centered column */}
      <div className="mx-auto w-full max-w-[1120px] px-6 pb-4 pt-12 sm:pt-16">
        {/* 1. Project Header */}
        <header className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-solid border-neutral-200 bg-white px-3.5 py-1 text-[0.82rem] font-medium text-neutral-700">
            <LuTarget aria-hidden="true" className="text-[#4e7dff]" />
            <span>Computer Vision · Sports Telemetry</span>
          </div>

          <h1 className="font-heading text-[2rem] font-normal leading-[1.45] tracking-[0.02em] text-[#B84A27] sm:text-[3rem]">
            STRIDE
          </h1>

          <p className="mt-3 text-[1.25rem] font-semibold leading-[1.45] text-neutral-800">
            Stroke Tracking, Rally Intelligence &amp; Dynamic Evaluation
          </p>

          <div className={`${cardCls} mt-6 p-5 sm:px-7 sm:py-6`}>
            <p className=" text-pretty text-[1.125rem] leading-[1.65] text-neutral-800">
              An offline, single-camera computer vision pipeline built to run on
              local consumer hardware. STRIDE tracks fast-moving tennis balls,
              calibrates monocular camera depth, evaluates 17-keypoint player
              biomechanics, and renders a 1080p AR telemetry HUD alongside
              post-session diagnostics.
            </p>
          </div>
        </header>

        {/* 2. Main Rendered Output */}
        <section aria-label="Final rendered pipeline output" className="mb-12">
          <figure className={`${cardCls} overflow-hidden p-3 sm:p-4`}>
            <div className="overflow-hidden rounded-xl bg-neutral-950">
              <video
                controls
                playsInline
                preload="metadata"
                poster={strideMainVideo.poster || undefined}
                className="block aspect-video w-full object-contain"
              >
                <source src={strideMainVideo.src} type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            <figcaption className="mt-3 px-1 text-[1.125rem] leading-[1.6] text-neutral-800">
              {strideMainVideo.caption}
            </figcaption>
          </figure>
        </section>

        {/* 3. Expandable Walkthrough */}
        <StrideWalkthrough parts={walkthroughParts} />

        {/* 4. Repository & Return Strip */}
        <section aria-label="Repository links" className="mb-16">
          <div
            className={`${cardCls} flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6`}
          >
            <div className="flex items-center gap-3 text-[1.125rem] leading-[1.6] text-neutral-800">
              <LuGitBranch
                aria-hidden="true"
                className="shrink-0 text-[1.2rem] text-neutral-500"
              />
              <span>
                Source code, training notes, and calibration scripts live in the{" "}
                <strong className="font-semibold text-neutral-900">
                  {strideRepo.name}
                </strong>{" "}
                repository.
              </span>
            </div>

            <div className="flex items-center gap-4 text-[1.125rem]">
              <a
                href={strideRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#4e7dff] underline underline-offset-4 transition-colors duration-200 hover:text-neutral-900"
              >
                View Repo
              </a>
              <Link
                href="/index"
                className="font-medium text-neutral-700 transition-colors duration-200 hover:text-neutral-900"
              >
                ← Go back
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
