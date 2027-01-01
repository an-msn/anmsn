import Image from "next/image";
import Link from "next/link";
import { LuAsterisk, LuMail } from "react-icons/lu";
import { FiGithub } from "react-icons/fi";
import { FaChessKnight } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import CopyEmail from "./CopyEmail";
import { projects } from "../../../data/projects";
import { articles } from "../../../data/articles";

const OLD_PORTFOLIO_URL = "https://anmsn-v1.vercel.app/";

const surfaceCls =
  "border border-solid border-neutral-300/80 bg-white " +
  "shadow-[0_2px_10px_rgba(16,24,40,0.06),0_1px_2px_rgba(16,24,40,0.04)]";

const cardCls = `rounded-2xl ${surfaceCls}`;

const socialLinks = [
  {
    href: "https://www.github.com/an-msn/",
    label: "GitHub",
    icon: <FiGithub aria-hidden="true" />,
  },
  {
    href: "https://www.instagram.com/an.msn_",
    label: "Instagram",
    icon: <FiInstagram aria-hidden="true" />,
  },
  {
    href: "https://link.chess.com/play/gpJXkh",
    label: "Chess",
    icon: <FaChessKnight aria-hidden="true" />,
  },
];

export default function IndexPage() {
  return (
    <div data-dotted-page="" className="min-h-screen w-full">
      {/* Top-left marker */}
      <div className="w-full px-6 pt-28 sm:px-10 sm:pt-10">
        <p className="text-[0.9rem] font-normal tracking-[0.01em] text-orange-600">
          03/ Index
        </p>
      </div>

      {/* Main centered editorial column */}
      <div className="mx-auto w-full max-w-[1120px] px-6 pb-10">
        {/* 1. Welcome Section */}
        <header className="mx-auto mb-10 max-w-[640px] pt-10 text-center sm:mb-14 sm:pt-16">
          <h1 className="mx-auto -rotate-[4deg] font-handwritten text-[2.6rem] font-normal leading-[1.2] text-neutral-500 sm:text-[3.4rem]">
            Welcome to my corner
            <br />
            on the internet :)
          </h1>
        </header>

        {/* 2. Shelf */}
        <section aria-label="Shelf" className="mb-10">
          <div
            className={`mb-7 flex w-full items-start gap-4 rounded-3xl px-6 py-4 sm:items-center sm:gap-5 sm:rounded-full sm:px-8 sm:py-4 ${surfaceCls}`}
          >
            <Image
              src="/assets/bookcase.svg"
              alt=""
              aria-hidden="true"
              width={36}
              height={36}
              unoptimized
              className="mt-1 h-9 w-9 shrink-0 sm:mt-0"
            />

            <p className="m-0 min-w-0 flex-1 text-[1.125rem] leading-[1.65] text-neutral-800">
              Recent projects, journals, and thoughts that wouldn&apos;t leave
              me alone. Some are finished, some are just leaning against the
              wall. Have a look around.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {projects.map((project) => {
              const isInteractive = Boolean(project.href || project.repoUrl);
              const cardClassName = `${cardCls} group flex scroll-mt-28 flex-col-reverse gap-5 p-5 sm:scroll-mt-24 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:p-6 ${
                isInteractive
                  ? "transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400/70 hover:shadow-[0_10px_24px_rgba(16,24,40,0.09)]"
                  : ""
              }`;

              const cardContent = (
                <>
                  {/* Left: top-left title + body description + repo link */}
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3
                      className={`text-[1.2rem] font-semibold leading-snug text-neutral-900 ${
                        isInteractive
                          ? "transition-colors duration-200 group-hover:text-[#4e7dff]"
                          : ""
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-[1.125rem] leading-[1.65] text-neutral-800">
                      {project.description || project.summary}
                    </p>

                    {project.repoUrl ? (
                      <span className="mt-3 inline-flex w-fit items-center gap-1.5 text-[0.95rem] font-medium text-[#4e7dff] underline-offset-4 group-hover:underline">
                        <FiGithub
                          aria-hidden="true"
                          className="shrink-0 text-[0.95rem]"
                        />
                        <span>{project.repoLabel || "View repository"} ↗</span>
                      </span>
                    ) : project.href ? (
                      <span className="mt-3 inline-flex w-fit items-center gap-1 text-[0.95rem] font-medium text-[#4e7dff] underline-offset-4 group-hover:underline">
                        <span>{project.ctaLabel || "Read more"} →</span>
                      </span>
                    ) : null}

                    {project.date && (
                      <p className="mt-4 text-[0.875rem] text-neutral-500">
                        {project.date}
                      </p>
                    )}
                  </div>

                  {/* Right: optional project image */}
                  {project.image && (
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-[#f1f2f3] sm:aspect-auto sm:h-[156px] sm:w-[250px] md:h-[164px] md:w-[280px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(min-width: 768px) 280px, (min-width: 640px) 250px, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </>
              );

              if (project.href) {
                return (
                  <Link
                    key={project.slug}
                    id={project.slug}
                    href={project.href}
                    className={cardClassName}
                  >
                    {cardContent}
                  </Link>
                );
              }

              if (project.repoUrl) {
                const isExternal = project.repoUrl.startsWith("http");
                return (
                  <a
                    key={project.slug}
                    id={project.slug}
                    href={project.repoUrl}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={cardClassName}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <article
                  key={project.slug}
                  id={project.slug}
                  className={cardClassName}
                >
                  {cardContent}
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Journals and publications */}
        <section aria-label="Journals and publications" className="mb-8">
          <ul className="flex flex-col gap-7">
            {articles.map((article) => {
              const href =
                article.url === undefined
                  ? `/articles/${article.slug}`
                  : article.url;
              const isExternal = Boolean(href?.startsWith("http"));
              const titleLinkCls =
                "inline text-neutral-900 transition-colors duration-200 hover:text-[#4e7dff]";

              return (
                <li
                  key={article.slug}
                  id={article.slug}
                  className="flex scroll-mt-28 items-start gap-4 sm:scroll-mt-24"
                >
                  <LuAsterisk
                    aria-hidden="true"
                    className="mt-[0.2rem] shrink-0 text-[1.25rem] text-[#4e7dff]"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[1.2rem] font-semibold italic leading-snug text-neutral-900">
                      {!href ? (
                        <span>{article.title}</span>
                      ) : isExternal ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={titleLinkCls}
                        >
                          {article.title}
                          <span className="ml-1.5 not-italic text-[0.95rem] text-[#4e7dff]">
                            ↗
                          </span>
                        </a>
                      ) : (
                        <Link href={href} className={titleLinkCls}>
                          {article.title}
                        </Link>
                      )}
                    </h3>

                    {article.description && (
                      <p className="mt-1.5 max-w-[860px] text-[1.125rem] leading-[1.65] text-neutral-800">
                        {article.description}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Archive: previous portfolio */}
        <div className="mb-8 flex justify-end">
          <a
            href={OLD_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-col-reverse items-end gap-2.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="text-right text-[0.95rem] italic leading-snug text-neutral-900 transition-colors duration-200 group-hover:text-[#4e7dff]">
              Archive. old site{" "}
              <span aria-hidden="true" className="not-italic">
                ↗
              </span>
            </span>

            <div className="relative w-[200px] shrink-0 rounded-[2px] border border-neutral-300/90 bg-white p-1.5 shadow-[0_2px_8px_rgba(16,24,40,0.08)] sm:w-[220px]">
              {/* left masking tape */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-3 -top-1.5 z-10 h-3.5 w-10 -rotate-[32deg] rounded-[1px] border border-neutral-400/50 bg-neutral-300/80 shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
              />
              {/* right gray masking tape */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-1.5 z-10 h-3.5 w-10 rotate-[32deg] rounded-[1px] border border-neutral-400/50 bg-neutral-300/80 shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
              />

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                <Image
                  src="/assets/old-portfolio.webp"
                  alt="Screenshot of my previous portfolio"
                  fill
                  sizes="220px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </a>
        </div>

        {/* 4. Contact Me */}
        <section
          id="contact"
          aria-labelledby="lets-connect-heading"
          className="mb-16 scroll-mt-28 sm:scroll-mt-24"
        >
          <div className={`${cardCls} p-7 sm:p-9`}>
            <div className="flex items-center gap-2.5">
              <LuMail
                aria-hidden="true"
                className="shrink-0 text-[1.4rem] text-neutral-500"
              />

              <h2
                id="lets-connect-heading"
                className="text-[1.6rem] font-semibold leading-none tracking-[-0.015em] text-neutral-900"
              >
                Contact Me
              </h2>
            </div>

            <div className="mt-4 space-y-4 text-[1.125rem] leading-[1.65] text-neutral-600">
              <p className="text-neutral-800">
                I prefer text-based communication. You can reach me here:
              </p>

              <div className="space-y-2 text-neutral-800">
                <p className="flex flex-wrap items-center gap-x-1.5">
                  <span>Email:</span>
                  <CopyEmail user="ananthumsn02" domain="gmail" tld="com" />
                </p>

                <p className="flex flex-wrap items-center gap-x-1.5">
                  <span>Signal:</span>
                  <span className="font-semibold text-neutral-900">
                    @anmsn.11
                  </span>
                </p>
              </div>

              <div
                className="flex items-center gap-2.5 pt-2"
                aria-label="Social links"
              >
                {socialLinks.map((item) => {
                  const external = item.href.startsWith("http");
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-solid border-neutral-200 bg-neutral-50/70 text-[1.05rem] text-neutral-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-white hover:text-[#4e7dff]"
                    >
                      {item.icon}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Closing note */}
        <div className="flex flex-col items-center pt-2 text-center">
          <p className="mx-auto -rotate-[4deg] font-handwritten text-[2rem] font-normal leading-[1.2] text-neutral-500 sm:text-[2.7rem]">
            cheers,
            <br />
            anmsn
          </p>
        </div>
      </div>
    </div>
  );
}
