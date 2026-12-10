import { cva, type VariantProps } from "class-variance-authority";

/** shadcn-style Button variants, on tokens only. Hover is a short ease-out, no bounce. */
export const buttonVariants = cva(
	"stitched inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,background-color,color] duration-200 ease-out-soft hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50",
	{
		variants: {
			variant: {
				solid: "bg-primary text-primary-foreground shadow-fabric hover:bg-foreground",
				outline: "border-2 border-primary bg-background/70 text-primary hover:bg-secondary",
				ghost: "text-foreground hover:bg-secondary",
			},
			size: {
				default: "px-6 py-3 text-base",
				sm: "px-4 py-2 text-sm",
				icon: "size-11",
			},
		},
		defaultVariants: { variant: "solid", size: "default" },
	},
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
