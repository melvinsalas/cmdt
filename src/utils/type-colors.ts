export type TypeVariant = {
	label: string;
	badge: string;
};

const neutral = 'border-line bg-off-soft text-ink-muted';

export const typeVariants: Record<string, TypeVariant> = {
	ordinary: { label: 'Ordinaria', badge: 'border-ordinary-line bg-ordinary-soft text-ordinary' },
	extraordinary: { label: 'Extraordinaria', badge: 'border-extraordinary-line bg-extraordinary-soft text-extraordinary' },
	concurso: { label: 'Concurso', badge: neutral },
	licitacion: { label: 'Licitación', badge: neutral },
	plan: { label: 'Plan de Gobierno', badge: neutral },
	orden: { label: 'Orden del Día', badge: neutral },
};

const fallback: TypeVariant = { label: 'General', badge: neutral };

export const normalizeType = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ');

export const getTypeVariant = (type?: string): TypeVariant => {
	if (!type) return fallback;
	const key = normalizeType(type);
	return typeVariants[key] ?? { ...fallback, label: type };
};
