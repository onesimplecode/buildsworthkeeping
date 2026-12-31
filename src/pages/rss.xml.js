import rss from '@astrojs/rss';
import { CREDIT_NAME, LICENSE_NOTICE, SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getRecords } from '../utils/records';
import { url } from '../utils/url';

export async function GET(context) {
	const posts = await getRecords();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: new URL(url('/'), context.site),
		items: posts.map((post) => ({
			...post.data,
			link: url(`/blog/${post.id}/`),
		})),
		customData: `<copyright>© ${new Date().getFullYear()} ${CREDIT_NAME}. Unless otherwise noted, posts are licensed under ${LICENSE_NOTICE.name}: ${LICENSE_NOTICE.url}</copyright>`,
	});
}
