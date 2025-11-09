import NewsList from '@/components/news-list';
import {
	getNewsForYear,
	getAvailableNewsYears,
	getAvailableNewsMonths,
	getNewsForYearAndMonth,
} from '@/lib/news';
import Link from 'next/link';
import ErrorPage from './error';

const FilteredNewsPage = async ({ params }) => {
	const filterParams = await params;

	const selectedYear = filterParams.filter?.[0] || null;
	const selectedMonth = filterParams.filter?.[1] || null;

	let news;
	let links = getAvailableNewsYears();

	if (selectedYear && !selectedMonth) {
		news = getNewsForYear(selectedYear);
		links = getAvailableNewsMonths(selectedYear);
	}

	if (selectedYear && selectedMonth) {
		news = getNewsForYearAndMonth(selectedYear, selectedMonth);
		links = [];
	}

	let newsContent = <p>No news found.</p>;

	if (news && news.length > 0) {
		newsContent = <NewsList news={news} />;
	}

	if (selectedYear && !getAvailableNewsYears().includes(Number(selectedYear))) {
		return <ErrorPage error={{ message: 'Invalid year' }} />;
	}

	if (
		selectedMonth &&
		!getAvailableNewsMonths(selectedYear).includes(Number(selectedMonth))
	) {
		return <ErrorPage error={{ message: 'Invalid month' }} />;
	}

	return (
		<>
			<header id='archive-header'>
				<nav>
					<ul>
						{links.map((link) => {
							const href = selectedYear
								? `/archive/${selectedYear}/${link}`
								: `/archive/${link}`;

							return (
								<li key={link}>
									<Link href={href}>{link}</Link>
								</li>
							);
						})}
					</ul>
				</nav>
			</header>
			{newsContent}
		</>
	);
};

export default FilteredNewsPage;
