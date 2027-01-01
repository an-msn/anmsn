import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import SelectedWork from "./SelectedWork";
import { cardCls, labelCls, textLinkCls } from "./styles";
import { projects } from "../../../data/projects";

// Edit this one line to adjust font size, line-height, or color for all About paragraphs
const bodyTextCls =
  "text-pretty text-[1.125rem] leading-[1.6] text-neutral-800";
const paragraphCls = `mb-5 ${bodyTextCls}`;

const darkBtnCls =
  "inline-flex items-center gap-2 rounded-full bg-[#101828] px-5 py-3 " +
  "text-[0.95rem] font-medium leading-none text-white " +
  "transition-colors duration-200 hover:bg-[#1d2939] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101828]";

const About = () => {
  const featured = projects.filter((p) => p.featured);

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1140px] px-6 pb-24 pt-28"
    >
      <p className="mb-2 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-neutral-500">
        02 / About
      </p>

      <h2 className="mb-10 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-neutral-500">
        A little about me and my background.
      </h2>

      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-12">
        {/* LEFT: story */}
        <div className="min-w-0 flex-1">
          <p className={`mb-3 ${bodyTextCls}`}>
            Growing up in the green foothills of the Western Ghats, in
            Kerala&apos;s culturally rich landscapes, I came to love the space
            where tech, art, and human connection meet.
          </p>

          <p className={paragraphCls}>
            Hey, I&apos;m Ananthu, though I go by{" "}
            <span className="font-semibold text-sky-500">An</span>.
          </p>

          <p className={paragraphCls}>
            I mostly work with JavaScript, React, Java, and Python, building
            user-centric solutions that balance functionality, aesthetics, and
            accessibility, grounded in thorough research. Lately I&apos;ve been
            deep in machine learning: training detection models, working out
            camera geometry and motion tracking, and squeezing real-time
            inference onto modest local hardware. I&apos;m also drawn to the
            Free Software movement and the communities built around&nbsp;it.
          </p>

          <p className={paragraphCls}>
            I lean minimalist: less, but better. I try to choose my tools and
            habits with care, learn a little every day, and favour clarity and
            calm over excess.
          </p>

          <p className={paragraphCls}>
            Away from the screen, you&apos;ll find me playing cricket or racquet
            sports, or occasionally challenging someone to a game of chess. If
            you&apos;re up for one, tap the knight icon and we&apos;ll find a
            time. I&apos;m also keen on vintage 35mm film, chasing candid frames
            and the happy accidents of light leaks on old rolls.
          </p>

          <p className={paragraphCls}>
            I&apos;ll be updating this space soon with a full About page and a
            gallery of my favourite clicks. Until then, thanks for stopping by.
            If something here sparks an idea, I&apos;d love to hear from you.
          </p>

          <div className="mt-8">
            <Link href="/shelf" className={`group ${textLinkCls}`}>
              Shelf
              <LuArrowRight
                aria-hidden="true"
                className="text-base transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* RIGHT: cards */}
        <div className="flex w-full min-w-0 flex-col gap-5 lg:w-[510px] lg:shrink-0">
          <SelectedWork projects={featured} />

          <article className={cardCls} aria-label="Get in touch">
            <h2 className={`mb-3 ${labelCls}`}>Get in touch</h2>

            <p className="mb-3 text-[1rem] leading-normal text-neutral-600">
              Always up for a good build, especially around full-stack web,
              frontend, or applied AI/ML.
              <br />
              If you&apos;re working on something interesting, I&apos;d love to
              hear about it.
            </p>

            <p className="mb-5 text-[1rem] leading-normal text-neutral-600">
              I&apos;m located in Kerala, India (IST). I&apos;ll get back to you
              as soon as I can.
            </p>

            <Link
              href="/index#contact"
              className="inline-block text-[1rem] font-medium text-sky-500 underline underline-offset-4 transition-colors duration-200 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              Index / Reach out
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
};

export default About;
