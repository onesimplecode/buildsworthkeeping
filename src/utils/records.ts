import { type CollectionEntry, getCollection } from 'astro:content';
import { RECORD_PREFIX } from '../consts';

type Post = CollectionEntry<'blog'>;

// Newest first. Posts from the same day go by record number.
// The build stops if two posts share a number.
export const getRecords = async () => {
	const posts = await getCollection('blog');
	const seen = new Map<number, string>();
	for (const { id, data } of posts) {
		const other = seen.get(data.record);
		if (other) throw new Error(`Posts "${other}" and "${id}" both use record ${data.record}.`);
		seen.set(data.record, id);
	}
	return posts.sort(
		(a, b) =>
			b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || b.data.record - a.data.record,
	);
};

// 7 becomes BWK-0007.
export const recordId = (post: Post) =>
	`${RECORD_PREFIX}-${String(post.data.record).padStart(4, '0')}`;

// The first tag is the post's topic: "ai-coding-agents" becomes "AI coding agents".
export const topic = (post: Post) =>
	post.data.tags[0]
		?.split('-')
		.map((word) => (word === 'ai' ? 'AI' : word))
		.join(' ');

// About 225 words a minute. Leaves out code, footnotes, links' addresses and HTML tags.
export const readingTime = (post: Post) => {
	const text = (post.body ?? '')
		.replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
		.replace(/^\[\^[^\]]+\]:.*(\n[ \t]+.*)*/gm, '')
		.replace(/<[^>]+>/g, '')
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1');
	const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%-]*/gu)?.length ?? 0;
	return `${Math.max(1, Math.round(words / 225))}\u00a0min`;
};
