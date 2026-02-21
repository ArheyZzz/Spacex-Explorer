import Footer from '../../pages/Footer/Footer';
import './Layout.css';
import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
	return (
		<div className='layout'>
			{' '}
			{/* [FIX] flex-контейнер для sticky footer */}
			<header className='header'>
				<h1 className='header-title'>Space-Explorer</h1>
				<nav className='navbar'>
					<NavLink to='/'>Главная</NavLink>
					<NavLink to='/about'>Описание проекта</NavLink>
				</nav>
			</header>
			<main className='main-content'>
				<Outlet />
			</main>
			{/* [FIX] Footer теперь «прилипает» снизу при коротком контенте */}
			<Footer />
		</div>
	);
}
