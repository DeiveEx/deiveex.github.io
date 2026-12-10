import type { iconPaths } from './components/IconPaths';

export const SITE = {
	name: 'Felipe Cavaco',
	role: 'Game Developer',
	description: 'Game Developer with experience in desktop, mobile and console development',
	email: 'felipe.carmo.cavaco@gmail.com',
	logo: '/assets/images/misc/avatar.png',
	portrait: '/assets/images/misc/avatar_real.jpg',
};

/** Links in the top navigation bar. */
export const NAV_LINKS: { label: string; href: string }[] = [
	{ label: 'Portfolio', href: '/portfolio/' },
	{ label: 'About', href: '/about/' },
	{ label: 'Archive', href: '/archive/' },
	{ label: 'Categories', href: '/categories/' },
];

/** Social links, shown as icons in the navigation bar and as text in the footer. */
export const SOCIAL_LINKS: { label: string; href: string; icon: keyof typeof iconPaths }[] = [
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/felipe-carmo-cavaco/',
		icon: 'linkedin-logo',
	},
	{ label: 'GitHub', href: 'https://github.com/DeiveEx', icon: 'github-logo' },
	{ label: 'X/Twitter', href: 'https://x.com/DeiveExDev', icon: 'x-logo' },
	{
		label: 'Bluesky',
		href: 'https://bsky.app/profile/deiveexdev.bsky.social',
		icon: 'butterfly',
	},
	{ label: 'YouTube', href: 'https://www.youtube.com/@DeiveEx', icon: 'youtube-logo' },
	{ label: 'E-mail', href: `mailto:${SITE.email}`, icon: 'envelope' },
];

/** Project types, used by the portfolio filter and card badges. The order here is the order of the filter buttons. */
export const PROJECT_TYPES = {
	commercial: 'Commercial',
	tools: 'Tools',
	personal: 'Personal',
	jam: 'Game Jam',
} as const;

/**
 * How project cards show their name:
 * - 'fade': over the bottom of the image, on a dark fade;
 * - 'caption': in a bar below the image, so it never covers it.
*/
export const CARD_LABEL: 'fade' | 'caption' = 'fade';

/** Builds a page title such as "About | Felipe Cavaco". */
export const pageTitle = (title?: string) => (title ? `${title} | ${SITE.name}` : SITE.name);

/** Portfolio Facts Project status. Most useful to avoid wrong/invalid values*/
export const PROJECT_STATUS = [
	'Released', 
	'In development', 
	'Prototype', 
	"Unreleased",
] as const;