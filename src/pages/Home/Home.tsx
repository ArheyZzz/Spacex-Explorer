import './Home.css';
import { useEffect, useMemo, useReducer } from 'react';
import { fetchReducer } from '../../reducers/fetchReducer';
import type { Filter, State } from '../../types';
import { fetchLaunches } from '../../api/spacex';
import { Link, useSearchParams } from 'react-router-dom';

const initial: State = { status: 'idle', data: [], error: null };

export default function Home() {
	const [state, dispatch] = useReducer(fetchReducer, initial);

	const dateFmt = new Intl.DateTimeFormat('ru-RU', {
		dateStyle: 'medium',
		timeStyle: 'short',
	});

	useEffect(() => {
		const controller = new AbortController();
		async function load() {
			dispatch({ type: 'loading' });
			try {
				const data = await fetchLaunches(controller.signal);
				dispatch({ type: 'success', payload: data });
			} catch (e) {
				if (e instanceof Error) {
					if (e.name === 'AbortError') return;
					dispatch({ type: 'error', payload: e.message });
				} else {
					dispatch({ type: 'error', payload: 'Fetch error' });
				}
			}
		}
		load();
		return () => controller.abort();
	}, []);

	const retry = () => {
		dispatch({ type: 'loading' });
		fetchLaunches()
			.then(data => dispatch({ type: 'success', payload: data }))
			.catch((e: unknown) =>
				dispatch({
					type: 'error',
					payload: e instanceof Error ? e.message : 'Fetch error',
				})
			);
	};

	const [search, setSearch] = useSearchParams();
	const filter = (search.get('filter') as Filter) || 'all';

	const changeFilter = (f: Filter) => {
		// === PAGINATION: сбрасываем страницу при смене фильтра
		if (f === 'all') setSearch({ page: '1' });
		else setSearch({ filter: f, page: '1' });
	};

	const visible = useMemo(() => {
		const list = state.data;
		switch (filter) {
			case 'done':
				return list.filter(l => l.success === true);
			case 'notDone':
				return list.filter(l => l.success === false);
			default:
				return list;
		}
	}, [state.data, filter]);

	// === PAGINATION: состояние берём из URL
	const PAGE_SIZE = 9;
	const rawPage = Number(search.get('page') || '1');
	const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
	const page = Math.min(
		totalPages,
		Math.max(1, isFinite(rawPage) ? rawPage : 1)
	);

	const pageItems = useMemo(() => {
		const start = (page - 1) * PAGE_SIZE;
		return visible.slice(start, start + PAGE_SIZE);
	}, [visible, page]);

	const goPage = (p: number) => {
		const params: Record<string, string> = { page: String(p) };
		if (filter !== 'all') params.filter = filter;
		setSearch(params);
	};

	const isLoading = state.status === 'idle' || state.status === 'loading';
	const isError = state.status === 'error';
	const isReady = state.status === 'success';

	return (
		<section className='home card'>
			<h2 className='home-title'>Запуски SpaceX</h2>

			{isLoading && <p className='home-loading badge'>Загрузка запусков…</p>}

			{isError && (
				<div className='home-error'>
					<p>❌ Ошибка: {state.error}</p>
					<button type='button' onClick={retry}>
						Повторить
					</button>
				</div>
			)}

			{isReady && (
				<>
					<div className='filters-btns'>
						<button
							type='button'
							onClick={() => changeFilter('all')}
							disabled={filter === 'all'}
							className={filter === 'all' ? 'active' : undefined}
						>
							Все запуски
						</button>
						<button
							type='button'
							onClick={() => changeFilter('notDone')}
							disabled={filter === 'notDone'}
							className={filter === 'notDone' ? 'active' : undefined}
						>
							Неудачные запуски
						</button>
						<button
							type='button'
							onClick={() => changeFilter('done')}
							disabled={filter === 'done'}
							className={filter === 'done' ? 'active' : undefined}
						>
							Удачные запуски
						</button>
					</div>

					{visible.length === 0 ? (
						<p className='home-loading badge'>Пусто: запусков не найдено.</p>
					) : (
						<>
							<ul className='home-list'>
								{pageItems.map(l => (
									<li key={l.id} className='home-list-item'>
										<Link
											to={`/details/${l.id}`}
											className='home-list-item-link link'
											aria-label={`Подробнее о запуске ${l.name}`}
										>
											<b>{l.name}</b>
											{l.img && (
												<img src={l.img} alt={l.name} className='mission-img' />
											)}
											<div>
												<div className='home-list-item-date'>
													{dateFmt.format(new Date(l.date_utc))}
												</div>
												{l.success !== null && (
													<div
														className={`home-list-item-success ${l.success ? 'success' : 'not-success'}`}
													>
														{l.success ? '✅ Успешный' : '❌ Неудачный'}
													</div>
												)}
											</div>
										</Link>
									</li>
								))}
							</ul>

							<nav className='pager'>
								<button onClick={() => goPage(page - 1)} disabled={page === 1}>
									← Назад
								</button>
								<span className='pager__info'>
									Стр. <b>{page}</b> из <b>{totalPages}</b>
								</span>
								<button
									onClick={() => goPage(page + 1)}
									disabled={page === totalPages}
								>
									Вперёд →
								</button>
							</nav>
						</>
					)}
				</>
			)}
		</section>
	);
}
