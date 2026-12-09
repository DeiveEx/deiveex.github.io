/**
 * Returns the video id of a YouTube link, or undefined if it isn't one.
 * Accepts youtu.be/<id>, youtube.com/watch?v=<id>, /embed/<id>, /shorts/<id> and /live/<id>.
 */
export function youtubeId(url: string): string | undefined {
	let parsed: URL;
	try {
		parsed = new URL(url);
	} catch {
		return undefined;
	}
	const host = parsed.hostname.replace(/^(www\.|m\.)/, '');
	if (host === 'youtu.be') return parsed.pathname.slice(1) || undefined;
	if (host !== 'youtube.com' && host !== 'youtube-nocookie.com') return undefined;
	const fromQuery = parsed.searchParams.get('v');
	if (fromQuery) return fromQuery;
	const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
	return match?.[1];
}

/** Privacy-friendly embed URL: youtube-nocookie.com doesn't set cookies until the video is played. */
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;

/** The video's page on YouTube, where YouTube itself handles things like age checks. */
export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
