'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

let instance: Lenis | null = null;

/** Pause smooth scrolling (e.g. while a full-screen menu is open). */
export function lockScroll(locked: boolean) {
	if (locked) {
		instance?.stop();
		document.documentElement.style.overflow = 'hidden';
	} else {
		instance?.start();
		document.documentElement.style.overflow = '';
	}
}

/** Scroll the page to a vertical position, smoothly. */
export function scrollToY(y: number) {
	if (instance) instance.scrollTo(y, { duration: 1.2 });
	else window.scrollTo({ top: y, behavior: 'smooth' });
}

/** Inertial scrolling on desktop; native scrolling on touch devices and for reduced motion. */
export default function SmoothScroll() {
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const lenis = new Lenis({ lerp: 0.11, autoRaf: true, anchors: true });
		instance = lenis;
		return () => {
			lenis.destroy();
			instance = null;
		};
	}, []);
	return null;
}
