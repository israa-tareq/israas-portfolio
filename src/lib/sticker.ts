/**
 * Shared sticker behaviour: drag anywhere, and the top-right corner peels back on hover / press.
 * Used by the Sticker component and by the sticker folder (for stickers placed from it).
 */
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

const HOVER = 0.22; // how far the corner lifts on hover (share of the sticker)
const PRESS = 0.38; // and while held / dragged
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

interface Hooks {
	onDragEnd?: (d: Draggable) => void;
}

/** Same markup as Sticker.astro, for stickers made in the browser. */
export function buildSticker(name: string, className: string) {
	const el = document.createElement("div");
	el.className = `sticker select-none drop-shadow-lg ${className}`;
	el.style.setProperty("--src", `url(/stickers/${name}.png)`);
	el.setAttribute("aria-hidden", "true");
	el.innerHTML = `<img src="/stickers/${name}.png" alt="" decoding="async" draggable="false" class="sticker-img h-auto w-full" />
		<div class="peel-turn"><div class="peel-main"><div class="peel-art"></div></div>
		<div class="peel-flap-wrap"><div class="peel-flap"><div class="peel-back"></div></div></div></div>`;
	return el;
}

export function initSticker(el: HTMLElement, hooks: Hooks = {}): Draggable {
	const existing = Draggable.get(el);
	if (existing) return existing;

	// the peel layers need the sticker's size in px
	const size = () => {
		const w = el.offsetWidth;
		const h = el.offsetHeight;
		el.style.setProperty("--w", `${w}px`);
		el.style.setProperty("--h", `${h}px`);
		el.style.setProperty("--d", `${(w + h) / Math.SQRT2}px`);
	};
	new ResizeObserver(size).observe(el);
	size();
	el.classList.add("peel-ready");

	// the peel only moves when someone hovers / presses, so it stays on with reduced motion, just quicker
	const peel = (p: number) => gsap.to(el, { "--p": p, duration: calm.matches ? 0.15 : 0.35, ease: "power3.out" });
	let held = false;

	el.addEventListener("pointerenter", (e) => {
		if (e.pointerType === "mouse" && !held) peel(HOVER);
	});
	el.addEventListener("pointerleave", () => {
		if (!held) peel(0);
	});

	return Draggable.create(el, {
		type: "x,y",
		bounds: document.body,
		zIndexBoost: false,
		onPress() {
			held = true;
			el.classList.add("is-held");
			el.style.zIndex = "30"; // the sticker you just touched stays on top
			peel(PRESS);
		},
		onRelease() {
			held = false;
			el.classList.remove("is-held");
			peel(el.matches(":hover") ? HOVER : 0);
		},
		onDragEnd() {
			hooks.onDragEnd?.(this);
		},
	})[0];
}
