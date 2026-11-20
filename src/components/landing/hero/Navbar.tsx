import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <>
      {/* SVG Gooey Filter for Organic Connected Tabs */}
      <svg className="absolute size-0" aria-hidden="true">
        <filter id="nav-shape" x="-10%" y="-50%" width="120%" height="200%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
        </filter>
      </svg>

      <header
        data-hero-nav="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 text-black select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0"
      >
        {/* Gooey Backdrop Mask */}
        <div aria-hidden="true" className="absolute inset-0 will-change-transform" style={{ filter: 'url(#nav-shape)' }}>
          <div className="absolute -inset-x-10 -top-6 h-10 transition-colors duration-500 bg-white" />
          <div className="flex items-start justify-between px-6 pt-3">
            {/* Left Logo Tab Hanging Down */}
            <div className="-mt-3 flex items-center rounded-t-none rounded-b-3xl px-4 py-2.5 pt-5.5 transition-colors duration-500 bg-white shadow-lg">
              <svg viewBox="0 0 1080 800" aria-label="NiceCrate" className="size-9 opacity-0">
                <rect width="100%" height="100%" fill="none" />
              </svg>
            </div>

            {/* Right Menu Pill Container */}
            <div className="-mt-3 flex items-center gap-1 rounded-t-none rounded-b-3xl p-2 pt-5 transition-colors duration-500 bg-white shadow-lg">
              <span className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium opacity-0">Templates</span>
              <span className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium opacity-0">Creator Program</span>
              <span className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium opacity-0">Wishlist</span>
              <span className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium opacity-0">Orders</span>
              <span className="ml-2 flex size-10 items-center justify-center opacity-0" />
            </div>
          </div>
        </div>

        {/* Foreground Interactive Content */}
        <div className="relative flex items-center justify-between px-6 pt-3">
          {/* Logo Badge Button */}
          <a
            href="/"
            aria-label="NiceCrate Home"
            className="pointer-events-auto flex items-center py-2 px-3 transition-transform duration-300 hover:scale-105"
          >
            <svg viewBox="0 0 1080 800" aria-label="NiceCrate" className="size-9 drop-shadow-sm">
              <g transform="translate(-253 -218) scale(1.25 1)">
                <path
                  d="M232 465C232 345 315 248 449 248C503 245 553 247 577 273C616 312 613 354 608 400C600 488 621 586 673 649C719 708 788 726 847 675C888 638 918 619 956 627C1005 634 1033 677 1036 725C1045 823 1007 922 929 960C873 988 806 993 743 985C686 978 641 951 613 911C560 837 542 754 533 665C527 606 526 548 495 508C468 473 432 483 409 505C379 533 384 576 399 611C416 652 451 689 476 726C513 779 536 828 532 879C530 932 506 964 458 980C405 998 339 976 300 941C254 900 233 841 233 773Z"
                  className="fill-black"
                />
                <path
                  d="M779 668C710 650 665 595 645 524C632 480 628 431 635 385C642 331 671 292 718 269C766 244 821 244 866 254C947 272 1000 335 1017 411C1027 453 1021 475 1001 493C972 519 943 511 909 504C856 491 819 501 793 527C755 563 750 613 779 668Z"
                  className="fill-[#666BFF]"
                />
              </g>
            </svg>
          </a>

          {/* Navigation Links */}
          <nav className="pointer-events-auto relative flex items-center gap-1 rounded-3xl p-1.5 bg-white/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border border-black/10 md:border-none shadow-xl md:shadow-none">
            <a
              href="#templates"
              className="group relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors duration-300 text-black/70 hover:text-black"
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">Templates</span>
                <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">Templates</span>
              </span>
            </a>

            <a
              href="#creator"
              className="group relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors duration-300 text-black/70 hover:text-black"
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">Creator Program</span>
                <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">Creator Program</span>
              </span>
              <span className="rounded-sm bg-[#666BFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white shadow-sm">Soon</span>
            </a>

            <a
              href="#wishlist"
              className="group relative hidden sm:flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors duration-300 text-black/70 hover:text-black"
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">Wishlist</span>
                <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">Wishlist</span>
              </span>
            </a>

            <a
              href="#orders"
              className="group relative hidden sm:flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors duration-300 text-black/70 hover:text-black"
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:-translate-y-full">Orders</span>
                <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.6,0,0.2,1)] group-hover:translate-y-0">Orders</span>
              </span>
            </a>

            {/* Get Started Purple Pill CTA */}
            <a
              href="#get-started"
              className="ml-2 inline-flex items-center justify-center rounded-full bg-primary px-4 py-1.5 text-xs md:text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#4b50e5] hover:scale-105 active:scale-95 cursor-pointer"
            >
              Get started
            </a>
          </nav>
        </div>
      </header>
    </>
  );
};
