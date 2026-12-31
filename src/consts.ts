// Site-wide settings. Change wording here and every page picks it up.

export const SITE_TITLE = 'Builds Worth Keeping';
export const SITE_DESCRIPTION = 'Practical thinking on AI, engineering and leadership';

// The badge in the header, and the start of every record number (BWK-0001).
// Posts hold only the number, so changing this renames them all.
export const RECORD_PREFIX = 'BWK';

export const CREDIT_NAME = 'David Lin';
export const AUTHOR_ROLE = 'Engineering leader, Seattle';
export const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/see-david-lin/';

// The home page bio, shown with the author's name emphasized.
export const BIO_AFTER_NAME = ` is an engineering leader in Seattle with 20+ years of engineering experience. Each record takes one hard idea and shows the reasoning, the numbers and what to try next.`;

export const AI_DISCLOSURE =
	'Researched, sourced and drafted with AI. David Lin adds sources, edits and approves.';

export const LICENSE_NOTICE = {
	before: `${CREDIT_NAME}’s original contributions are licensed under `,
	name: 'CC BY-NC-SA 4.0',
	url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
};

// Buttondown username. While it is empty, the sign-up boxes and the Subscribe
// button stay hidden, because a form without an account would not work.
export const BUTTONDOWN_USERNAME: string = 'zencin';

// Links in the site footer, before the RSS link.
export const FOOTER_LINKS: { label: string; href: string; icon: 'linkedin' | 'github' }[] = [
	{ label: 'LinkedIn', href: LINKEDIN_PROFILE, icon: 'linkedin' },
	{ label: 'GitHub', href: 'https://github.com/onesimplecode', icon: 'github' },
];
