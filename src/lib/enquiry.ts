import { site } from '#lib/site.ts';

export const topics = [
	{ label: 'Buying products', line: 'I would like to ask about buying products.' },
	{ label: 'Growing cane', line: 'I would like to ask about supplying cane to the mill.' },
	{ label: 'A school or university visit', line: 'We would like to arrange a visit.' },
	{ label: 'Something else', line: '' }
] as const;

export interface Enquiry {
	topic: string;
	message: string;
	name: string;
}

/** Turns the visitor's answers into a plain-text email. Unanswered questions are left out. */
export function writeEmail({ topic, message, name }: Enquiry) {
	const paragraphs = [
		'Hello Chatthe Group,',
		topics.find((item) => item.label === topic)?.line,
		message.trim(),
		name.trim()
	];

	const subject = [topic || 'Enquiry', name.trim() && `from ${name.trim()}`]
		.filter(Boolean)
		.join(' ');
	const body = paragraphs.filter(Boolean).join('\n\n');
	const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;

	return { subject, body, href: `mailto:${site.email}?${query}` };
}
