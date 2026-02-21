import type { Launch, RawLaunch } from '../types';

const API = 'https://api.spacexdata.com/v4/launches';

export async function fetchLaunches(signal?: AbortSignal): Promise<Launch[]> {
	const res = await fetch(API, { signal });
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

	const raw: RawLaunch[] = await res.json(); // ← типизируем ответ
	return raw.map(
		(x): Launch => ({
			// ← убираем any, явно возвращаем Launch
			id: x.id,
			name: x.name,
			date_utc: x.date_utc,
			img: x.links?.patch?.small ?? null,
			success: x.success ?? null,
			links: { patch: x.links?.patch ?? undefined },
			article: x.links?.article ?? null,
			youtube_id: x.links?.youtube_id ?? null,
			details: x.details ?? null,
		})
	);
}

export async function fetchLaunchById(
	id: string,
	signal?: AbortSignal
): Promise<Launch> {
	const res = await fetch(`${API}/${id}`, { signal });
	if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

	const x: RawLaunch = await res.json(); // ← тоже типизируем
	return {
		id: x.id,
		name: x.name,
		date_utc: x.date_utc,
		img: x.links?.patch?.large ?? x.links?.patch?.small ?? null,
		success: x.success ?? null, // ← теперь есть в типе Launch
		links: { patch: x.links?.patch ?? undefined },
		article: x.links?.article ?? null,
		youtube_id: x.links?.youtube_id ?? null,
		details: x.details ?? null,
	};
}
