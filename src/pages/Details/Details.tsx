import './Details.css';
import { useEffect, useReducer } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchReducer } from '../../reducers/fetchReducer';
import type { State } from '../../types';
import { fetchLaunchById } from '../../api/spacex';

const initial: State = { status: 'idle', data: [], error: null };

export default function Details() {
	const { id } = useParams<{ id: string }>();
	const nav = useNavigate();
	const [state, dispatch] = useReducer(fetchReducer, initial);

	useEffect(() => {
		if (!id) return;
		const controller = new AbortController();

		async function load() {
			dispatch({ type: 'loading' });
			try {
				const launch = await fetchLaunchById(id as string, controller.signal);
				dispatch({ type: 'success', payload: [launch] });
			} catch (e) {
				if (e instanceof Error && e.name === 'AbortError') return;
				dispatch({
					type: 'error',
					payload: e instanceof Error ? e.message : 'Fetch error',
				});
			}
		}

		load();
		return () => controller.abort();
	}, [id]);

	if (state.status === 'loading' || state.status === 'idle') {
		return (
			<div className='details card'>
				<p>Загрузка деталей…</p>
			</div>
		);
	}

	if (state.status === 'error') {
		return (
			<div className='details card'>
				<p>Ошибка: {state.error}</p>
				<button onClick={() => nav(-1)}>Назад</button>
			</div>
		);
	}

	const launch = state.data[0];
	if (!launch) {
		return (
			<div className='details card'>
				<p>Нет данных по этому запуску.</p>
				<button onClick={() => nav(-1)}>Назад</button>
			</div>
		);
	}

	const date = new Date(launch.date_utc).toLocaleString();

	return (
		<section className='details card'>
			<button className='back-btn' onClick={() => nav(-1)}>
				← Назад
			</button>

			<h2>{launch.name}</h2>
			<p>{date}</p>

			{launch.img && (
				<img className='details__img' src={launch.img} alt={launch.name} />
			)}

			{launch.details && <p className='details__text'>{launch.details}</p>}

			<div className='details__links'>
				{launch.article && (
					<a href={launch.article} target='_blank' rel='noreferrer'>
						Статья
					</a>
				)}
				{launch.youtube_id && (
					<a
						href={`https://www.youtube.com/watch?v=${launch.youtube_id}`}
						target='_blank'
						rel='noreferrer'
					>
						YouTube
					</a>
				)}
			</div>
		</section>
	);
}
