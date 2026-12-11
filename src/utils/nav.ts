import { menus, type MenuItem, type MenuSection } from '../data/menus';

export type Crumb = { title: string; href?: string };

/** Normalizes a path so "/a/b", "/a/b/" and "/a/b/index" compare equal. */
export const normalizePath = (path: string): string => {
	let value = decodeURI(path.split(/[?#]/)[0] ?? '/');
	value = value.replace(/\/index(\.html)?$/, '/');
	if (value.length > 1 && value.endsWith('/')) value = value.slice(0, -1);
	return value || '/';
};

export const isCurrent = (href: string, pathname: string): boolean =>
	!/^https?:/.test(href) && normalizePath(href) === normalizePath(pathname);

/** Finds the menu section and item that point at the given path. */
export const findMenuEntry = (pathname: string): { section: MenuSection; item: MenuItem } | undefined => {
	for (const section of menus) {
		const item = section.items.find((candidate) => isCurrent(candidate.href, pathname));
		if (item) return { section, item };
	}
	return undefined;
};

/** Default breadcrumb trail for a page, built from the menu structure. */
export const trailFor = (pathname: string): Crumb[] => {
	const entry = findMenuEntry(pathname);
	return entry ? [{ title: entry.section.title }] : [];
};

const archiveParents: Record<string, string> = {
	ordinary: '/transparencia/actas',
	extraordinary: '/transparencia/actas',
	licitacion: '/transparencia/licitaciones',
	concurso: '/transparencia/concursos',
	plan: '/transparencia/planes',
};

/** Breadcrumb trail for a record detail page, pointing back at its listing. */
export const trailForRecord = (type: string): Crumb[] => {
	const parentHref = archiveParents[type];
	const entry = parentHref ? findMenuEntry(parentHref) : undefined;
	if (!entry) return [{ title: 'Archivo', href: '/archivo' }];
	return [{ title: entry.section.title }, { title: entry.item.title, href: entry.item.href }];
};
