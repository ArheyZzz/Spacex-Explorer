import './About.css';

export default function About() {
	return (
		<section className='about card'>
			<h2>О проекте</h2>
			<p className='about__lead'>
				<strong>Space-Explorer</strong> — учебное React-приложение для работы с
				публичным API{' '}
				<a
					className='link'
					href='https://api.spacexdata.com/v4/launches'
					target='_blank'
					rel='noreferrer'
				>
					SpaceX
				</a>
				. Цель — отточить практику загрузки данных, фильтров, маршрутизации и
				типизации.
			</p>

			<div className='about__section'>
				<h3>🧠 Технологии</h3>
				<ul>
					<li>
						<span className='badge'>Vite</span> +{' '}
						<span className='badge'>React</span> +{' '}
						<span className='badge'>TypeScript</span>
					</li>
					<li>
						Маршрутизация: <code>react-router-dom</code> (Layout,{' '}
						<code>NavLink</code>, <code>Outlet</code>, <code>useParams</code>)
					</li>
					<li>
						Работа с API: собственный сервис + (опционально){' '}
						<code>@tanstack/react-query</code>
					</li>
					<li>
						Состояние: <code>useReducer</code> (вариант без React Query)
					</li>
					<li>Стили: CSS-переменные + CSS Nesting</li>
				</ul>
			</div>

			<div className='about__section'>
				<h3>⚙️ Функциональность</h3>
				<ul>
					<li>Список запусков: название, дата, статус, мини-патч миссии.</li>
					<li>
						Фильтры: <em>Все</em> / <em>Удачные</em> / <em>Неудачные</em>{' '}
						(синхронизированы с URL).
					</li>
					<li>
						Детальная страница запуска: изображение, описание, YouTube/Article.
					</li>
					<li>Состояния загрузки: loading / error / empty.</li>
				</ul>
			</div>

			<div className='about__section'>
				<h3>🔍 Архитектура</h3>
				<ul>
					<li>
						<code>api/spacex.ts</code> — изоляция запросов и нормализация
						ответа.
					</li>
					<li>
						<code>types.ts</code> — строгие типы (<code>RawLaunch</code> →{' '}
						<code>Launch</code>).
					</li>
					<li>
						<code>reducers/fetchReducer.ts</code> — FSM для загрузки данных
						(если без React Query).
					</li>
					<li>
						UI-компоненты разнесены по папкам <code>pages/*</code> и{' '}
						<code>components/*</code>.
					</li>
				</ul>
			</div>

			<div className='about__section about__author'>
				<h3>👨‍💻 Автор</h3>
				<p>
					Проект создан <strong>Юрием при поддержке GPT</strong>. GitHub:{' '}
					<a className='link' href='#' target='_blank' rel='noreferrer'>
						ссылка
					</a>{' '}
					• Портфолио:{' '}
					<a className='link' href='#' target='_blank' rel='noreferrer'>
						ссылка
					</a>
				</p>
			</div>
		</section>
	);
}
