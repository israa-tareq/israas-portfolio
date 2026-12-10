export const site = {
	name: "Israa Alawami",
	nameAr: "اسراء العوامي",
	role: {
		en: "Software Engineer | Cloud & DevOps Enthusiast",
		ar: "مهندسة برمجيات | شغوفة بالحوسبة السحابية وDevOps",
	},
	github: "https://github.com/israa-tareq",
	email: "israaalawami@gmail.com",
	linkedin: "https://www.linkedin.com/in/israa-alawami-021bb6437",
	phone: { display: "+218 91 1371798", tel: "+218911371798" },
	/** tool names stay in English in both languages */
	skills: [
		{ en: "Laravel", ar: "Laravel" },
		{ en: "PHP", ar: "PHP" },
		{ en: "MySQL", ar: "MySQL" },
		{ en: "Docker", ar: "Docker" },
		{ en: "Docker Compose", ar: "Docker Compose" },
		{ en: "Redis", ar: "Redis" },
		{ en: "Azure", ar: "Azure" },
		{ en: "Cloud infrastructure basics", ar: "أساسيات البنية التحتية السحابية" },
		{ en: "Intro to machine learning", ar: "مقدمة في تعلّم الآلة" },
	],
	nav: [
		{ href: "/", label: { en: "Home", ar: "الرئيسية" }, icon: "home" },
		{ href: "/about", label: { en: "About", ar: "نبذة عني" }, icon: "about" },
		{ href: "/projects", label: { en: "Projects", ar: "المشاريع" }, icon: "work" },
		{ href: "/contact", label: { en: "Contact", ar: "تواصل" }, icon: "contact" },
	],
} as const;
