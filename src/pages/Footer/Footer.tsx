import './Footer.css';
import { NavLink } from 'react-router-dom';

export default function Footer() {
	return (
		<footer className='footer'>
			<span className='footer-content'>
				<p className='footer-symbol'>©</p>
				<span>2025 Space-Explorer | </span>
				<NavLink to='/about'>О проекте</NavLink>
			</span>
		</footer>
	);
}
