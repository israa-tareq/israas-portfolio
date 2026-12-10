/**
 * Text is swapped by CSS (see the T component). Attributes can't be, so elements that need an
 * Arabic alt or aria-label carry data-ar-alt / data-ar-label, and the tab title lives on <html>.
 */
export function applyLang(lang: string) {
	const root = document.documentElement;
	const ar = lang === "ar";
	const title = ar ? root.dataset.titleAr : root.dataset.titleEn;
	if (title) document.title = title;
	for (const [data, attr] of [
		["arAlt", "alt"],
		["arLabel", "aria-label"],
	] as const) {
		const enKey = data === "arAlt" ? "enAlt" : "enLabel";
		const sel = data === "arAlt" ? "[data-ar-alt]" : "[data-ar-label]";
		for (const el of document.querySelectorAll<HTMLElement>(sel)) {
			el.dataset[enKey] ??= el.getAttribute(attr) ?? "";
			el.setAttribute(attr, (ar ? el.dataset[data] : el.dataset[enKey]) ?? "");
		}
	}
}
