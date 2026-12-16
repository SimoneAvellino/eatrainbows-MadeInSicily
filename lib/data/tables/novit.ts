/** @format */

import type { Shape, TablesSection } from './types';

const base = '/assets/images/tables/novita';

// Shape of the piece shown in each photo (1.webp … 6.webp)
const shapes: Shape[] = ['circle', 'rectangle', 'square', 'circle', 'circle', 'circle'];
const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export const novit: TablesSection = {
	slug: 'novita',
	titleKey: 'tables.sections.novita.title',
	descKey: 'tables.sections.novita.desc',
	quote: '',
	items: shapes.map((shape, i) => ({
		title: `Novità ${numerals[i]}`,
		dimension: '',
		weight: '',
		thickness: '',
		paintingTechniqueKey: '',
		shape,
		image: {
			src: `${base}/${i + 1}.webp`,
			width: 500,
			height: 500,
			alt_it: '',
			alt_en: '',
		},
		formats: [],
	})),
};
