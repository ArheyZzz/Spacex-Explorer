import './NotFound.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function NotFound() {
	const [count, setCount] = useState(5);
	const navigate = useNavigate();

	useEffect(() => {
		if (count <= 0) navigate('/');

		const interval = setInterval(() => {
			setCount(prevCount => prevCount - 1);
		}, 1000);
		return () => {
			clearInterval(interval);
		};
	}, [count]);

	return (
		<div className='notFound'>
			<h2>Страница не найдена :(</h2>
			<p>Вы будете перенаправлены на главную через {count}</p>
		</div>
	);
}

export default NotFound;
