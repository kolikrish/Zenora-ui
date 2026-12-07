"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import SplitType from "split-type";
import "./SteelworksHero.css";

export interface SteelworksHeroProps {
  /** Five image URLs in order: outer left, inner left, hero, inner right, outer right. */
  images?: [string, string, string, string, string];
  imageAlts?: [string, string, string, string, string];
  studioName?: string;
  navLinks?: { label: string; href: string }[];
  title?: string;
  socialLinks?: { label: string; href: string }[];
  className?: string;
}

const defaultImages: [string, string, string, string, string] = [
  "/portrait-orbit/img1.jpg",
  "/portrait-orbit/img2.jpg",
  "/portrait-orbit/img3.jpg",
  "/portrait-orbit/img4.jpg",
  "/portrait-orbit/img5.jpg",
];

export function SteelworksHero({
  images = defaultImages,
  imageAlts = ["Industrial detail", "Material study", "Featured project", "Architectural form", "Workshop detail"],
  studioName = "Foundry & Form",
  title = "Form follows\nfunction.",
  socialLinks = [
    { label: "Instagram", href: "#instagram" },
    { label: "LinkedIn", href: "#linkedin" },
  ],
  className = "",
}: SteelworksHeroProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;

    gsap.registerPlugin(CustomEase);
    CustomEase.create("steelworks-hop", "0.9, 0, 0.1, 1");
    CustomEase.create("steelworks-glide", "0.8, 0, 0.2, 1");

    let split: SplitType | undefined;
    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray<HTMLElement>(".sw-hero__image");
      const width = window.innerWidth;
      const scale = 0.2;
      const gap = 40;
      const rotations = [-15, 5, -7.5, 10, -2.5];
      const scaledWidth = width * scale;
      const rowWidth = scaledWidth * images.length + gap * (images.length - 1);
      const startX = (width - rowWidth) / 2;
      const offscreenX = startX - width * 1.3;

      images.forEach((image, index) => {
        const centerX = startX + index * (scaledWidth + gap) + scaledWidth / 2 - width / 2;
        const initialX = offscreenX + index * (scaledWidth + gap) + scaledWidth / 2 - width / 2;
        gsap.set(image, { scale, x: initialX, rotation: rotations[index], borderRadius: "2.5rem" });
        image.dataset.centerX = String(centerX);
      });

      split = new SplitType(root.current!.querySelectorAll<HTMLElement>(".sw-hero__split"), {
        types: "lines",
        lineClass: "sw-hero__line",
      });
      split.lines?.forEach((line) => {
        const mask = document.createElement("span");
        mask.className = "sw-hero__line-mask";
        line.parentNode?.insertBefore(mask, line);
        mask.appendChild(line);
      });
      gsap.set(root.current!.querySelectorAll(".sw-hero__line"), { y: "125%" });

      const timeline = gsap.timeline({ delay: 1 });
      timeline.to(".sw-hero__bar", {
        scaleX: 1, duration: 1.5, ease: "steelworks-glide",
        onComplete: () => gsap.set(".sw-hero__bar", { transformOrigin: "right" }),
      });
      timeline.to(".sw-hero__bar", { scaleX: 0, duration: 1.25, ease: "steelworks-hop" });
      timeline.to(".sw-hero__overlay", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1, ease: "steelworks-hop",
      }, "<0.75");
      timeline.to(images, {
        x: (_index, element) => Number((element as HTMLElement).dataset.centerX),
        duration: 1.5, ease: "steelworks-glide", stagger: 0.025,
      }, "<");
      timeline.addLabel("spread");
      timeline.to(images.slice(0, 2), { x: "-100vw", duration: 1.5, ease: "steelworks-glide" }, "spread");
      timeline.to(images.slice(3), { x: "100vw", duration: 1.5, ease: "steelworks-glide" }, "spread");
      timeline.to(images[2], {
        scale: 1, x: 0, rotation: 0, borderRadius: 0,
        duration: 1.5, ease: "steelworks-glide",
      }, "<");
      timeline.to(".sw-hero__nav .sw-hero__line", {
        y: "0%", duration: 1, stagger: 0.1, ease: "power3.out",
      }, "<1");
      timeline.to(".sw-hero__heading .sw-hero__line", {
        y: "0%", duration: 1, stagger: 0.1, ease: "power3.out",
      }, "<");
      timeline.to(".sw-hero__social .sw-hero__line", {
        y: "0%", duration: 1, stagger: 0.1, ease: "power3.out",
      }, "<0.25");

    }, root);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className={`sw-hero ${className}`} aria-label={`${studioName} introduction`}>
      <div className="sw-hero__overlay" aria-hidden="true"><div className="sw-hero__bar" /></div>

      <div className="sw-hero__images" aria-hidden="true">
        {images.map((src, index) => (
          <div className={`sw-hero__image${index === 2 ? " sw-hero__image--main" : ""}`} key={`${src}-${index}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- The images are transformed independently by GSAP. */}
            <img src={src} alt={imageAlts[index] ?? ""} />
          </div>
        ))}
      </div>

      <div className="sw-hero__content">
        <div className="sw-hero__heading"><h1 className="sw-hero__split">{title}</h1></div>
        <div className="sw-hero__social">
          <p className="sw-hero__split">Independent industrial design consultancy</p>
          <div className="sw-hero__social-links">
            {socialLinks.map((link) => <a className="sw-hero__split" href={link.href} key={link.label}>{link.label}</a>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SteelworksHero;
