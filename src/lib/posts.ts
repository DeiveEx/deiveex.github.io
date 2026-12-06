import { type CollectionEntry, getCollection } from 'astro:content';

/** A post, with its date taken from its file name. */
export type Post = CollectionEntry<'posts'> & {
	data: CollectionEntry<'posts'>['data'] & { date: Date };
};

/**
 * Reads the date at the start of a post's file name, e.g. `2025-06-20-i-won-a-games-contest`.
 * The file name is the only source of the date, so there's nothing to keep in sync.
 */
function dateFromId(id: string): Date {
	const match = id.match(/^(\d{4})-(\d{2})-(\d{2})-/);
	const date = match && new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
	// The round trip rejects impossible dates such as 2025-02-30.
	if (!date || date.toISOString().slice(0, 10) !== id.slice(0, 10)) {
		throw new Error(`Post "${id}": the file name must start with a valid date, as in 2025-06-20-my-post.md`);
	}
	return date;
}

/** All posts, newest first. Posts are sorted by file name, so same-day posts follow their names. */
export async function getPosts(): Promise<Post[]> {
	return (await getCollection('posts'))
		.map((post) => ({ ...post, data: { ...post.data, date: dateFromId(post.id) } }))
		.sort((a, b) => b.id.localeCompare(a.id));
}

export const postUrl = (id: string) => `/posts/${id}/`;

export const formatDate = (date: Date) =>
	date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
