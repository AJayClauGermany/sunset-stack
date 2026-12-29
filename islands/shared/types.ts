export interface Successor {
	name: string;
	url: string;
}

export interface Flagged {
	package: string;
	range: string;
	field: string;
	notice: string;
	tool: { slug: string; name: string; sunset: string } | null;
	successors: Successor[];
}

export interface AuditReport {
	checked: number;
	flagged: Flagged[];
}
