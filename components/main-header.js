import NavLink from './nav-link';
import Link from 'next/link';

const MainHeader = () => {
	return (
		<header id='main-header'>
			<div id='logo'>
				<Link href='/'>My News App</Link>
			</div>
			<nav>
				<ul>
					<li>
						<Link href='/'>Home</Link>
					</li>
					<li>
						<NavLink href='/news'>All News</NavLink>
					</li>
					<li>
						<NavLink href='/archive'>Archive</NavLink>
					</li>
				</ul>
			</nav>
		</header>
	);
};

export default MainHeader;
