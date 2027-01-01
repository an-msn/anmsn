import Data from "./Data";
import Social from "./Social";
import Scroll from "./Scroll";
import DetectionBox from "./DetectionBox";

const Home = () => {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100svh-20px)] w-full max-w-[1000px] flex-col px-6 pb-6 pt-24 md:pt-20"
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-12 py-4 md:flex-row md:justify-between md:gap-10 lg:gap-16">
        <div className="min-w-0 flex-1 max-md:text-center md:-mt-5">
          <Data />
          <Social />
        </div>

        <div className="flex w-full justify-center max-md:order-first md:w-[280px] md:shrink-0 lg:w-[320px]">
          <DetectionBox />
        </div>
      </div>

      <Scroll />
    </section>
  );
};

export default Home;
