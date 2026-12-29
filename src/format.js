const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Spelled out rather than Intl, whose short months differ between Node and
// browser releases and would change the text during hydration.
export function formatDate(iso) {
	const [year, month, day] = iso.split('-').map(Number);
	return `${day} ${MONTHS[month - 1]} ${year}`;
}

export function lifespan(from, to) {
	const months = Math.round((new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24 * 30.4375));
	const years = Math.floor(months / 12);
	const rest = months % 12;
	return [years && `${years} yr`, rest && `${rest} mo`].filter(Boolean).join(' ') || 'under a month';
}

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
