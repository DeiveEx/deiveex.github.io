import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: SITE.name,
		description: SITE.description,
		site: context.site!,
		items: posts.map(({ id, data }) => ({
			title: data.title,
			pubDate: data.date,
			description: data.excerpt,
			categories: data.categories,
			link: postUrl(id),
		})),
	});
}
