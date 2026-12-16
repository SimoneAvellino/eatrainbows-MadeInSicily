'use client';

import { useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { getTable } from '@/lib/catalog';
import { CONTACT, whatsappHref } from '@/lib/contact';
import { configSummary, tablesList } from '@/lib/tableConfig';
import { useSelection } from '@/components/selection/SelectionProvider';
import { resolveConfig, useStoredConfigs } from '@/components/selection/useTableConfigs';
import OpenStatus from '@/components/layout/OpenStatus';
import { Icon, type IconName } from '@/components/ui/Icon';
import PageIntro from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';

function Detail({
	icon,
	label,
	children,
}: {
	icon: IconName;
	label: string;
	children: React.ReactNode;
}) {
	return (
		<div className='flex gap-5 border-b border-porcelain/10 py-6'>
			<Icon
				name={icon}
				size={20}
				className='mt-0.5 shrink-0 text-sunshine/85'
			/>
			<div className='min-w-0'>
				<p className='text-[11px] uppercase tracking-[0.2em] text-porcelain/45'>{label}</p>
				<div className='mt-2 text-porcelain/90'>{children}</div>
			</div>
		</div>
	);
}

export default function ContactClient({ initialTable }: { initialTable?: string }) {
	const { t, lang } = useI18n();
	const { tables: saved, ready } = useSelection();
	const stored = useStoredConfigs();
	const preset = initialTable ? getTable(initialTable) : undefined;

	const [name, setName] = useState('');
	const [interest, setInterest] = useState(preset?.title ?? '');
	const [message, setMessage] = useState('');
	const [attach, setAttach] = useState(true);
	const [error, setError] = useState(false);

	const phones = CONTACT.phones.filter((p) => !p.italianOnly || lang === 'it');
	const canAttach = ready && saved.length > 0;

	const compose = () => {
		const lines: string[] = [];
		lines.push(message.trim() || t('contact.whatsappPreset'));
		const wanted = interest.trim();
		if (wanted) {
			// Arriving from a table page: describe the piece with the shape and size chosen there.
			const value =
				preset && wanted === preset.title
					? `*${preset.title}* — ${configSummary(preset, resolveConfig(preset, stored), t)} — ${window.location.origin}/tables/${preset.slug}`
					: wanted;
			lines.push('', `${t('contact.form.interest')}: ${value}`);
		}
		if (canAttach && attach) {
			lines.push('', `${t('contact.form.selection')}:`);
			const entries = saved.map((tb) => ({ table: tb, config: resolveConfig(tb, stored) }));
			lines.push(...tablesList(entries, t, window.location.origin));
		}
		if (name.trim()) lines.push('', `${t('contact.form.from')}: ${name.trim()}`);
		return lines.join('\n').trim();
	};

	const send = () => {
		if (!message.trim() && !interest.trim() && !(canAttach && attach)) {
			setError(true);
			return;
		}
		setError(false);
		window.open(whatsappHref(compose()), '_blank', 'noopener,noreferrer');
	};

	const label = 'block text-[11px] uppercase tracking-[0.2em] text-porcelain/50';

	return (
		<>
			<PageIntro
				eyebrow={t('contact.eyebrow')}
				title={t('contact.title')}
				intro={t('contact.intro')}
			/>

			<section className='container-x pb-24 md:pb-32'>
				<div className='grid gap-16 lg:grid-cols-12 lg:gap-16'>
					{/* Details */}
					<Reveal className='lg:col-span-5'>
						<div className='border-t border-porcelain/10'>
							<Detail
								icon='phone'
								label={t('contact.phone')}
							>
								<ul className='space-y-1'>
									{phones.map((p) => (
										<li key={p.href}>
											<a
												href={p.href}
												className='transition-colors hover:text-sunshine'
											>
												<span className='text-porcelain/50'>{p.name} · </span>
												{p.display}
											</a>
										</li>
									))}
								</ul>
							</Detail>
							<Detail
								icon='pin'
								label={t('contact.address')}
							>
								<p>
									{CONTACT.address.street}, {CONTACT.address.city}
								</p>
								<a
									href={CONTACT.address.mapsHref}
									target='_blank'
									rel='noreferrer noopener'
									className='link-line mt-2 text-[11px] uppercase tracking-[0.2em] text-porcelain/60 hover:text-porcelain'
								>
									{t('contact.directions')}
									<Icon
										name='arrow-up-right'
										size={14}
									/>
								</a>
							</Detail>
							<Detail
								icon='clock'
								label={t('contact.hours')}
							>
								<p>
									{t('hours.everyDay')} · {CONTACT.hours.open} — {CONTACT.hours.close}
								</p>
								<OpenStatus className='mt-2 text-[11px] uppercase tracking-[0.2em] text-porcelain/60' />
							</Detail>
						</div>
						<a
							href={whatsappHref(t('contact.whatsappPreset'))}
							target='_blank'
							rel='noreferrer noopener'
							className='btn-primary mt-10 w-full sm:w-auto'
						>
							<Icon
								name='whatsapp'
								size={17}
							/>
							{t('contact.whatsapp')}
						</a>
					</Reveal>

					{/* Composer */}
					<Reveal
						delay={0.12}
						className='lg:col-span-7'
					>
						<form
							onSubmit={(e) => {
								e.preventDefault();
								send();
							}}
							className='stage p-6 sm:p-10 lg:p-12'
							noValidate
						>
							<h2 className='font-display text-[clamp(2rem,3.4vw,3rem)] italic leading-none'>
								{t('contact.form.title')}
							</h2>
							<p className='mt-4 max-w-md text-sm text-porcelain/55'>{t('contact.form.text')}</p>

							<div className='mt-10 grid gap-8 sm:grid-cols-2'>
								<label>
									<span className={label}>{t('contact.form.name')}</span>
									<input
										className='field'
										value={name}
										onChange={(e) => setName(e.target.value)}
										autoComplete='name'
									/>
								</label>
								<label>
									<span className={label}>{t('contact.form.interest')}</span>
									<input
										className='field'
										value={interest}
										placeholder={t('contact.form.interestPh')}
										onChange={(e) => setInterest(e.target.value)}
									/>
								</label>
								<label className='sm:col-span-2'>
									<span className={label}>{t('contact.form.message')}</span>
									<textarea
										className='field min-h-[9rem] resize-y'
										rows={5}
										value={message}
										placeholder={t('contact.form.messagePh')}
										onChange={(e) => {
											setMessage(e.target.value);
											if (error) setError(false);
										}}
										aria-invalid={error}
										aria-describedby={error ? 'composer-error' : undefined}
									/>
								</label>
							</div>

							{canAttach && (
								<label className='mt-8 flex cursor-pointer items-start gap-4'>
									<input
										type='checkbox'
										checked={attach}
										onChange={(e) => setAttach(e.target.checked)}
										className='peer sr-only'
									/>
									<span className='mt-0.5 grid h-5 w-5 shrink-0 place-items-center border border-porcelain/30 text-ink-900 transition-colors peer-checked:border-sunshine peer-checked:bg-sunshine peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-sunshine'>
										{attach && (
											<Icon
												name='check'
												size={14}
												strokeWidth={2}
											/>
										)}
									</span>
									<span className='text-sm text-porcelain/80'>
										{t('contact.form.attach')} ({saved.length})
										<span className='mt-1 block text-porcelain/45'>
											{saved.map((tb) => tb.title).join(' · ')}
										</span>
									</span>
								</label>
							)}

							{error && (
								<p
									id='composer-error'
									role='alert'
									className='mt-6 text-sm text-sunshine'
								>
									{t('contact.form.error')}
								</p>
							)}

							<div className='mt-10 flex flex-col gap-3 sm:flex-row'>
								<button
									type='submit'
									className='btn-primary'
								>
									<Icon
										name='whatsapp'
										size={16}
									/>
									{t('contact.form.whatsapp')}
								</button>
							</div>
						</form>
					</Reveal>
				</div>
			</section>

			{/* Map, toned to the night palette */}
			<Reveal
				amount={0.2}
				className='container-x pb-32 md:pb-40'
			>
				<div className='relative h-[360px] overflow-hidden border border-porcelain/10 md:h-[480px]'>
					<iframe
						title={t('contact.mapTitle')}
						src={CONTACT.address.embed}
						className='h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(0.88)_brightness(0.9)_hue-rotate(180deg)]'
						loading='lazy'
						allowFullScreen
						referrerPolicy='no-referrer-when-downgrade'
					/>
					<div className='pointer-events-none absolute inset-0 bg-cobalt/15 mix-blend-color' />
				</div>
			</Reveal>
		</>
	);
}
