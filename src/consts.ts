// Site-wide settings. Change wording here and every page picks it up.

export const SITE_TITLE = 'Builds Worth Keeping';
export const SITE_DESCRIPTION = 'Practical thinking on AI, engineering and leadership';

// The badge in the header, and the start of every record number (BWK-0001).
// Posts hold only the number, so changing this renames them all.
export const RECORD_PREFIX = 'BWK';

export const CREDIT_NAME = 'David Lin';
export const AUTHOR_ROLE = 'Engineering leader, Seattle';

// The home page bio. AI_DISCLOSURE is added after it.
export const BIO = `${CREDIT_NAME} is an engineering leader in Seattle with 20+ years of engineering experience. Each record takes one hard idea and shows the reasoning, the numbers and what to try next.`;

export const AI_DISCLOSURE =
	'Posts are researched and drafted with AI agents, then edited and approved by David Lin.';

export const LICENSE_NOTICE = {
	before: `Unless otherwise noted, posts by ${CREDIT_NAME} are licensed under `,
	name: 'CC BY-NC-SA 4.0',
	url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
};

// Buttondown username. While it is empty, the sign-up boxes and the Subscribe
// button stay hidden, because a form without an account would not work.
export const BUTTONDOWN_USERNAME: string = '';

// Links in the site footer, before the RSS link.
export const FOOTER_LINKS: { label: string; href: string }[] = [
	{ label: 'github', href: 'https://github.com/onesimplecode' },
];
