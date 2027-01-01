import { FiGithub, FiTwitter } from "react-icons/fi";
import { FaChessKnight } from "react-icons/fa";
import { TfiInstagram } from "react-icons/tfi";

const linkCls =
  "inline-flex text-[1.25rem] text-slate-400 transition-colors duration-200 " +
  "hover:text-[#2b8a9e] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b8a9e]";

const Social = () => {
  return (
    <div className="mt-8 flex items-center gap-6 max-lg:justify-center max-md:mt-4">
      <a
        href="https://www.github.com/an-msn/"
        aria-label="GitHub"
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <FiGithub aria-hidden="true" />
      </a>
      {/*  <a
        href="https://www.instagram.com/an.msn_"
        aria-label="X"
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <TfiInstagram aria-hidden="true" />
      </a> */}
      <a
        href="https://link.chess.com/play/gpJXkh"
        aria-label="Challenge me to a game of chess"
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <FaChessKnight aria-hidden="true" />
      </a>
    </div>
  );
};

export default Social;
