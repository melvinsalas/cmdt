import { getCollection, type CollectionEntry } from 'astro:content';

export type ArchiveEntry = CollectionEntry<'archive'>;
export type SessionEntry = CollectionEntry<'sessions'>;
export type RecordType = ArchiveEntry['data']['type'] | SessionEntry['data']['type'];
export type ResourceStatus = 'available' | 'unavailable' | 'pending';
export type SessionResource = 'agenda' | 'minutes' | 'video';

export type CollectionRecord = {
	slug: string;
	title: string;
	date: Date;
	type: RecordType;
	status?: Record<SessionResource, ResourceStatus>;
};

export const toSlug = (id: string) => id.replace(/\.(md|mdx)$/, '');

export const getResourceStatus = (value?: string): ResourceStatus =>
	value === undefined ? 'unavailable' : value === 'pending' ? 'pending' : 'available';

export async function getCollectionRecords(types?: RecordType[]): Promise<CollectionRecord[]> {
	const include = (type: RecordType) => !types || types.includes(type);
	const [archive, sessions] = await Promise.all([
		getCollection('archive', ({ data }) => include(data.type)),
		getCollection('sessions', ({ data }) => include(data.type)),
	]);

	return [
		...archive.map(({ id, data }) => ({
			slug: toSlug(id),
			title: data.title,
			date: data.date,
			type: data.type,
		})),
		...sessions.map(({ id, data }) => ({
			slug: toSlug(id),
			title: data.title,
			date: data.date,
			type: data.type,
			status: {
				agenda: getResourceStatus(data.agenda),
				minutes: getResourceStatus(data.minutes),
				video: getResourceStatus(data.video),
			},
		})),
	].sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function buildCollectionStaticPaths() {
	const [archive, sessions] = await Promise.all([getCollection('archive'), getCollection('sessions')]);

	return [...archive, ...sessions].map((entry) => ({
		params: { slug: toSlug(entry.id) },
		props: { entry },
	}));
}
