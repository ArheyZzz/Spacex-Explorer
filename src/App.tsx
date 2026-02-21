import { HashRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import NotFound from './pages/NotFound/NotFound';
import About from './pages/About/About';
import Details from './pages/Details/Details';

function App() {
	return (
		<HashRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route path='/' element={<Home />} />
					<Route path='/about' element={<About />} />
					<Route path='/details/:id' element={<Details />} />
					<Route path='*' element={<NotFound />} />
				</Route>
			</Routes>
		</HashRouter>
	);
}

export default App;
