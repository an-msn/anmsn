"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BiHomeAlt } from "react-icons/bi";
import { TbUserCircle } from "react-icons/tb";
import { TbMessage2 } from "react-icons/tb";
import { VscLibrary } from "react-icons/vsc";

const navItems = [
  { href: "/", section: "home", icon: <BiHomeAlt />, label: "Home" },
  { href: "/#about", section: "about", icon: <TbUserCircle />, label: "About" },
  { href: "/shelf", icon: <VscLibrary />, label: "Index" },
  { href: "/shelf#contact", icon: <TbMessage2 />, label: "Contact" },
];

const SECTION_IDS = ["home", "about"];

const navbarCls = [
  "navbar",
  "fixed top-8 left-1/2 -translate-x-1/2 z-[1000]",
  "flex items-center gap-[0.4rem] px-4 py-2",
  "h-[3.9rem] hover:h-[4.4rem] overflow-visible",
  "rounded-[9999px] border-2 border-solid border-[rgba(103,103,103,0.158)]",
  "bg-[rgba(255,255,255,0.789)] backdrop-blur-[12px]",
  "shadow-[0_1px_1px_rgba(117,117,117,0.341)]",
  "transition-[height] duration-300 ease-[ease]",
].join(" ");

const navItemCls =
  "nav-item group relative flex h-full cursor-pointer flex-col items-center justify-center";

const iconLinkCls = [
  "icon-link",
  "flex h-8 w-10 items-center justify-center rounded-xl",
  "text-[1.3rem] text-[#000000a2]",
  "transition-[translate,scale,background-color,color] duration-[250ms] ease-[ease]",
  "group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-transparent group-hover:text-[#4e7dff]",
].join(" ");

const navLabelCls = [
  "nav-label",
  "absolute inset-x-0 -bottom-1 translate-y-[10px] opacity-0",
  "text-center text-[0.75rem] font-medium whitespace-nowrap text-[#5555558a]",
  "[text-shadow:0_1px_2px_rgba(255,255,255,0.8)] pointer-events-none",
  "transition-all duration-300 ease-[ease]",
  "group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100",
].join(" ");

const Header = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");

  // On the home page, track which section is in the middle of the screen
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (item) => {
    if (item.section) return pathname === "/" && activeSection === item.section;
    return pathname.startsWith(item.href);
  };

  //stride
  if (pathname?.startsWith("/stride")) return null;

  return (
    <nav className={navbarCls} aria-label="Main navigation">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-label={item.label}
          aria-current={isActive(item) ? "true" : undefined}
          className={navItemCls}
        >
          <span aria-hidden="true" className={iconLinkCls}>
            {item.icon}
          </span>
          <span className={navLabelCls}>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default Header;
