'use client';

import { useI18n } from '@/i18n/I18nProvider';
import type { CatalogTable } from '@/lib/catalog';
import {
	boundsOf,
	configForShape,
	defaultConfig,
	formatFor,
	isAsPictured,
	isTwoAxis,
	SIZE_STEP,
	sizeLabel,
	thicknessOf,
	withSize,
	type TableConfig,
} from '@/lib/tableConfig';
import { ShapeIcon } from '@/components/ui/Icon';

const caption = 'text-[11px] uppercase tracking-[0.2em] text-porcelain/45';

function SizeSlider({
	label,
	value,
	bounds: [min, max],
	showValue = true,
	onChange,
}: {
	label: string;
	value: number;
	bounds: [number, number];
	showValue?: boolean;
	onChange: (value: number) => void;
}) {
	const fixed = min === max;
	const pct = fixed ? 100 : ((value - min) / (max - min)) * 100;
	return (
		<label className='mt-6 block'>
			<span className={`flex justify-between ${caption}`}>
				<span>{label}</span>
				{showValue && <span className='tabular-nums text-porcelain/85'>{value} cm</span>}
			</span>
			{!fixed && (
				<>
					<input
						type='range'
						min={min}
						max={max}
						step={SIZE_STEP}
						value={value}
						onChange={(e) => onChange(Number(e.target.value))}
						aria-valuetext={`${value} cm`}
						className='range mt-2'
						style={{ '--p': `${pct}%` } as React.CSSProperties}
					/>
					<span className='flex justify-between text-[11px] tabular-nums text-porcelain/35'>
						<span>{min} cm</span>
						<span>{max} cm</span>
					</span>
				</>
			)}
		</label>
	);
}

/** Shape and size picker; the choice feeds the WhatsApp request and the comparison. */
export default function TableConfigurator({
	table,
	config,
	onChange,
}: {
	table: CatalogTable;
	config: TableConfig | null;
	onChange: (config: TableConfig) => void;
}) {
	const { t } = useI18n();

	if (!config) {
		return (
			<section className='mt-10'>
				<h2 className={caption}>{t('table.configure')}</h2>
				<p className='mt-4 text-porcelain/60'>{t('table.bespokeOnly')}</p>
			</section>
		);
	}

	const format = formatFor(table, config.shape);
	const bounds = format ? boundsOf(format) : null;
	const pictured = isAsPictured(table, config);
	const photo = defaultConfig(table);
	const canReset = !pictured && photo !== null && isAsPictured(table, photo);

	return (
		<section
			aria-labelledby='configure-title'
			className='mt-10'
		>
			<div className='flex items-baseline justify-between gap-4'>
				<h2
					id='configure-title'
					className={caption}
				>
					{t('table.configure')}
				</h2>
				{pictured ? (
					<span className='text-[11px] uppercase tracking-[0.2em] text-sunshine/80'>{t('table.asPictured')}</span>
				) : (
					canReset && (
						<button
							type='button'
							onClick={() => onChange(photo)}
							className='link-line text-[11px] uppercase tracking-[0.2em] text-porcelain/55 hover:text-porcelain'
						>
							{t('table.backToPictured')}
						</button>
					)
				)}
			</div>

			{/* Shape */}
			<div
				role='group'
				aria-label={t('wa.shape')}
				className={`mt-5 grid gap-2 ${table.shapes.length > 2 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'}`}
			>
				{table.shapes.map((s) => {
					const active = s === config.shape;
					return (
						<button
							key={s}
							type='button'
							aria-pressed={active}
							onClick={() => {
								const next = configForShape(table, s);
								if (!active && next) onChange(next);
							}}
							className={`flex flex-col items-center gap-2.5 border px-2 py-4 text-xs tracking-[0.04em] transition-colors duration-300 ${
								active
									? 'border-sunshine/70 bg-porcelain/[0.04] text-porcelain'
									: 'border-porcelain/10 text-porcelain/55 hover:border-porcelain/30 hover:text-porcelain'
							}`}
						>
							<ShapeIcon
								shape={s}
								size={26}
								className={`transition-colors duration-300 ${active ? 'text-sunshine' : ''}`}
							/>
							{t(`shape.${s}`)}
						</button>
					);
				})}
			</div>

			{/* Size */}
			<div className='mt-8 flex items-end justify-between gap-4 border-t border-porcelain/10 pt-6'>
				<p className={caption}>{t('table.size')}</p>
				<p
					aria-live='polite'
					className='font-display text-3xl leading-none tabular-nums md:text-[2.4rem]'
				>
					{sizeLabel(config)}
				</p>
			</div>
			{bounds &&
				(isTwoAxis(config.shape) ? (
					<>
						<SizeSlider
							label={t('table.width')}
							value={config.w}
							bounds={bounds.w}
							onChange={(v) => onChange(withSize(table, config, 'w', v))}
						/>
						<SizeSlider
							label={t('table.length')}
							value={config.l}
							bounds={bounds.l}
							onChange={(v) => onChange(withSize(table, config, 'l', v))}
						/>
					</>
				) : (
					<SizeSlider
						label={t(config.shape === 'circle' ? 'table.diameter' : 'table.side')}
						value={config.w}
						bounds={bounds.w}
						showValue={false}
						onChange={(v) => onChange(withSize(table, config, 'w', v))}
					/>
				))}
			{bounds && (
				<p className='mt-6 flex items-baseline justify-between border-t border-porcelain/10 pt-4'>
					<span className={caption}>{t('table.thickness')}</span>
					<span className='text-porcelain/85'>{thicknessOf(table, config)}</span>
				</p>
			)}
		</section>
	);
}
