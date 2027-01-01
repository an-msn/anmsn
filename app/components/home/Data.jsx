const bodyTextCls =
  "text-pretty text-[1.125rem] leading-[1.7] text-neutral-600";

const Data = () => {
  return (
    <div className="flex flex-col">
      <h1 className="text-[2.75rem] leading-[1.08] tracking-[-0.02em] text-neutral-900 sm:text-[3.5rem] lg:text-[4rem]">
        <span className="font-extralight">Hey, I&apos;m</span>{" "}
        <span className="font-extrabold">An.</span>
      </h1>

      <p className={`mt-8 ${bodyTextCls}`}>
        I build software and ML models, mostly out of curiosity about how
        computers see the world and how people end up interacting with them.
      </p>

      <p className={`mt-4 ${bodyTextCls}`}>
        This quiet corner is basically my desk, where I leave my projects,
        writing, and unfinished experiments. Feel free to look around. Almost
        everything you&apos;ll find started with a question I couldn&apos;t drop
        :)
      </p>
    </div>
  );
};

export default Data;
