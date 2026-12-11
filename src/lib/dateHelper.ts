const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function toUTCDateString(date: Date): string {
	const day = days[date.getUTCDay()];
	const month = months[date.getUTCMonth()];
	const dayOfMonth = date.getUTCDate().toString().padStart(2, '0');
	const year = date.getUTCFullYear();

	return `${day} ${month} ${dayOfMonth} ${year}`;
}

export function toISODate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

export function fromISODate(value: string): Date {
	return new Date(`${value}T00:00:00Z`);
}

export function localISODate(offsetDays = 0): string {
	const now = new Date();
	const local = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays);
	const month = (local.getMonth() + 1).toString().padStart(2, '0');
	const day = local.getDate().toString().padStart(2, '0');
	return `${local.getFullYear()}-${month}-${day}`;
}
