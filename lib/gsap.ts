"use client";

/**
 * One shared place where the animation library (GSAP) is set up.
 * Components import { gsap, ScrollTrigger, useGSAP } from here.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// If the browser pauses the tab (e.g. it is in the background), animations
// catch up to where they should be instead of resuming late.
gsap.ticker.lagSmoothing(0);

// Handy for debugging in the browser console while developing (not in production).
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  (window as unknown as { __gsap: typeof gsap }).__gsap = gsap;
}

/** Animations only run for visitors who have NOT asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION_OK =
  "(prefers-reduced-motion: no-preference) and (min-width: 900px)";
export const MOBILE_MOTION_OK =
  "(prefers-reduced-motion: no-preference) and (max-width: 899px)";

export { gsap, ScrollTrigger, useGSAP };
