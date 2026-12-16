export const CONTACT = {
	whatsappNumber: '393476097090',
	phones: [
		{ name: 'Marianna', display: '+39 347 609 7090', href: 'tel:+393476097090', italianOnly: false },
		{ name: 'Alessandro', display: '+39 331 286 7417', href: 'tel:+393312867417', italianOnly: true },
	],
	address: {
		street: 'Via Calapitrulli, 5',
		city: '98039 Taormina (ME)',
		mapsHref: 'https://maps.app.goo.gl/hJFzveab5hY5PzyE7',
		embed:
			'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3416.973135338637!2d15.28551737602273!3d37.85227390769177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x131411a2224c4485%3A0x3e490597412c2f6d!2sVia%20Calapitrulli%2C%205%2C%2098039%20Taormina%20ME!5e0!3m2!1sit!2sit!4v1765283229486!5m2!1sit!2sit',
	},
	hours: { open: '9:30', close: '23:00', openMinutes: 9 * 60 + 30, closeMinutes: 23 * 60 },
	social: {
		instagram: 'https://www.instagram.com/made_in_sicily_taormina/',
		facebook: 'https://www.facebook.com/madeinsicilytaormina',
	},
} as const;

export function whatsappHref(text?: string) {
	const base = `https://wa.me/${CONTACT.whatsappNumber}`;
	return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Whether the atelier is open right now, in Taormina's time zone. */
export function isOpenNow(date = new Date()) {
	const parts = new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Europe/Rome',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	}).formatToParts(date);
	const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
	const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
	const minutes = h * 60 + m;
	return minutes >= CONTACT.hours.openMinutes && minutes < CONTACT.hours.closeMinutes;
}
