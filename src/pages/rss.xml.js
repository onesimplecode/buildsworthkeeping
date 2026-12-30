import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { CREDIT_NAME, LICENSE_NOTICE, SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { url } from '../utils/url';

export async function GET(context) {
	const posts = await getCollection('blog');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: url(`/blog/${post.id}/`),
		})),
		customData: `<copyright>© ${new Date().getFullYear()} ${CREDIT_NAME}. Unless otherwise noted, posts are licensed under ${LICENSE_NOTICE.name}: ${LICENSE_NOTICE.url}</copyright>`,
	});
}
