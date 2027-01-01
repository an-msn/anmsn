import { SiScrollreveal } from "react-icons/si";
import { LuArrowDown } from "react-icons/lu";

const Scroll = () => {
  return (
    <a
      href="#about"
      className="group inline-flex w-fit items-center gap-1.5 text-sm font-normal text-slate-600 transition-colors duration-200 hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-400"
    >
      <SiScrollreveal aria-hidden="true" className="text-[0.9rem]" />
      <span>Scroll to wander</span>
      <LuArrowDown
        aria-hidden="true"
        className="text-[0.95rem] transition-transform duration-200 group-hover:translate-y-1"
      />
    </a>
  );
};

export default Scroll;
