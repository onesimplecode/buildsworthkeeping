// Puts the base path in front of a link, if there is one.
export const url = (path: string) =>
	`${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
