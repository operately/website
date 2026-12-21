"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logoImage from "../layouts/operately-logo.svg";

const signUpUrl = import.meta.env.PUBLIC_SIGN_UP_URL;
const logInUrl = import.meta.env.PUBLIC_LOG_IN_URL;
const bookDemoUrl = import.meta.env.PUBLIC_BOOK_A_DEMO_URL?.trim() || "/contact";

const navigation = [
  {
    name: "Product",
    groups: [
      {
        heading: "Explore Operately",
        links: [
          { name: "All features", href: "/features/", featured: true },
          { name: "Goals & OKRs", href: "/features/#goals" },
          { name: "Projects & tasks", href: "/features/#projects" },
          { name: "KPIs", href: "/features/#kpis" },
          { name: "Check-ins & reviews", href: "/features/#reviews" },
          { name: "Team spaces & docs", href: "/features/#team-spaces" },
        ],
      },
      {
        heading: "Work with Operately",
        links: [
          { name: "AI assistants & MCP", href: "/ai/" },
          { name: "Open source", href: "/open-source/" },
          { name: "Releases", href: "/releases/" },
          { name: "Roadmap", href: "/roadmap/" },
        ],
      },
    ],
  },
  { name: "Pricing", href: "/pricing/" },
  {
    name: "Resources",
    groups: [
      {
        links: [
          { name: "Help center", href: "/help/" },
          { name: "Operations handbook", href: "/blueprint/" },
          { name: "KPI examples", href: "https://kpiexamples.operately.com" },
          { name: "Blog", href: import.meta.env.PUBLIC_BLOG_URL },
          { name: "API documentation", href: "/help/api/" },
        ],
      },
    ],
  },
  {
    name: "About",
    groups: [
      {
        links: [
          { name: "What is Operately?", href: "/what-is-operately/" },
          { name: "Masterplan", href: "/masterplan/" },
          { name: "Contact", href: "/contact/" },
          { name: "Community", href: import.meta.env.PUBLIC_DISCORD_URL },
        ],
      },
    ],
  },
];

function MenuLinks({ groups, onNavigate }) {
  return (
    <div className={groups.length > 1 ? "grid divide-y divide-gray-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0" : ""}>
      {groups.map(({ heading, links }) => (
        <div key={heading ?? "links"} className={heading ? "py-3 lg:px-3 lg:py-1" : ""}>
          {heading && (
            <p className="mb-1 px-3 text-xs font-semibold tracking-wider text-gray-500 uppercase lg:mt-2">
              {heading}
            </p>
          )}
          {links.map(({ name, href, featured }) => (
            <a
              key={name}
              href={href}
              onClick={onNavigate}
              className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-[15px] hover:bg-blue-50 hover:text-[#0055ff] lg:min-h-10 ${
                featured ? "font-semibold text-[#0055ff]" : "font-medium text-gray-800"
              }`}
            >
              {name}
              {featured && <ArrowRight aria-hidden="true" size={16} />}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
}

function Chevron() {
  return <ChevronDown aria-hidden="true" className="size-5 text-gray-500 group-data-[open]:rotate-180 lg:size-4" />;
}

function DesktopMenu() {
  const itemClass = "flex min-h-11 items-center gap-1 text-sm font-semibold text-gray-900 hover:text-[#0055ff]";

  return (
    <PopoverGroup className="hidden lg:flex lg:items-center lg:gap-8">
      {navigation.map(({ name, href, groups }) =>
        href ? (
          <a key={name} href={href} className={itemClass}>{name}</a>
        ) : (
          <Popover key={name} className="relative">
            <PopoverButton className={`group cursor-pointer rounded-sm outline-none data-[focus]:outline-2 data-[focus]:outline-offset-4 data-[focus]:outline-[#0055ff] data-[open]:text-[#0055ff] ${itemClass}`}>
              {name}
              <Chevron />
            </PopoverButton>
            <PopoverPanel
              unmount={false}
              className={`absolute top-full -left-5 z-10 mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl bg-white shadow-xl shadow-gray-900/10 ring-1 ring-gray-900/10 ${
                groups.length > 1 ? "w-[30rem] py-3" : "w-56 p-2"
              }`}
            >
              {({ close }) => <MenuLinks groups={groups} onNavigate={() => close()} />}
            </PopoverPanel>
          </Popover>
        ),
      )}
    </PopoverGroup>
  );
}

function Logo() {
  return (
    <a href="/" className="flex min-h-11 shrink-0 items-center">
      <img alt="Operately" src={logoImage.src} className="h-5 w-auto min-[360px]:h-6 lg:h-[30px]" />
    </a>
  );
}

function GetStarted() {
  return (
    <a
      href={signUpUrl}
      rel="nofollow"
      className="inline-flex min-h-11 items-center rounded-[7px] bg-[#161b26] px-3 text-sm font-semibold whitespace-nowrap text-white hover:bg-gray-800 lg:min-h-10 lg:px-4"
    >
      Get started
    </a>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  const itemClass = "flex min-h-13 w-full items-center justify-between text-base font-semibold text-gray-900";

  return (
    <>
      <div className="flex shrink-0 items-center gap-1 lg:hidden">
        <GetStarted />
        <button type="button" onClick={() => setOpen(true)} aria-label="Open main menu" className="-mr-2.5 grid size-11 place-items-center">
          <Menu aria-hidden="true" />
        </button>
      </div>

      <Dialog open={open} onClose={close} className="relative z-50 lg:hidden">
        <div className="fixed inset-0 bg-gray-950/20" aria-hidden="true" />
        <DialogPanel className="fixed inset-y-0 right-0 flex w-full flex-col bg-[#fafaf8] sm:max-w-sm">
          <DialogTitle className="sr-only">Main menu</DialogTitle>
          <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-5 py-4">
            <Logo />
            <div className="flex items-center gap-1">
              <GetStarted />
              <button type="button" onClick={close} aria-label="Close menu" className="-mr-2.5 grid size-11 place-items-center">
                <X aria-hidden="true" />
              </button>
            </div>
          </div>
          <nav aria-label="Mobile" className="overflow-y-auto overscroll-contain px-5 pt-2 pb-8">
            <div className="divide-y divide-gray-200 border-b border-gray-200">
              {navigation.map(({ name, href, groups }) =>
                href ? (
                  <a key={name} href={href} className={itemClass} onClick={close}>{name}</a>
                ) : (
                  <Disclosure key={name} as="div">
                    <DisclosureButton className={`group ${itemClass}`}>
                      {name}
                      <Chevron />
                    </DisclosureButton>
                    <DisclosurePanel className="pb-2">
                      <MenuLinks groups={groups} onNavigate={close} />
                    </DisclosurePanel>
                  </Disclosure>
                ),
              )}
            </div>
            <div className="mt-4 flex gap-6 text-base font-semibold">
              <a href={bookDemoUrl} rel="nofollow" className="flex min-h-11 items-center text-[#0055ff]">Book a demo</a>
              <a href={logInUrl} rel="nofollow" className="flex min-h-11 items-center">Log in</a>
            </div>
          </nav>
        </DialogPanel>
      </Dialog>
    </>
  );
}

export default function Navigation() {
  return (
    <header className="relative isolate z-10">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-5 py-4 lg:gap-12 lg:px-7 lg:py-6">
        <Logo />
        <DesktopMenu />
        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-6 lg:text-sm lg:font-semibold lg:whitespace-nowrap">
          <a href={bookDemoUrl} rel="nofollow" className="hover:text-[#0055ff]">Book a demo</a>
          <div className="h-6 w-px bg-gray-200" aria-hidden="true" />
          <a href={logInUrl} rel="nofollow" className="hover:text-[#0055ff]">Log in</a>
          <GetStarted />
        </div>
        <MobileMenu />
      </nav>
    </header>
  );
}
