import moment from 'moment';

export const formatDate = iso => moment.utc(iso).format('D MMM YYYY');

/** Whole years and months between two dates, by the calendar. */
export function lifespan(from, to) {
	const start = moment.utc(from);
	const end = moment.utc(to);

	const years = end.diff(start, 'years');
	start.add(years, 'years'); // moves `start` itself
	const months = end.diff(start, 'months');

	return [years && `${years} yr`, months && `${months} mo`].filter(Boolean).join(' ') || 'under a month';
}

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
