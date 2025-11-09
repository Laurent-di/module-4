import NewsList from '@/components/news-list';
import { getLatestNews } from '@/lib/news';

const LatestNewsPage = () => {
	const latestNews = getLatestNews();

	return (
		<>
			<h1>Latest News Page</h1>
			<NewsList news={latestNews} />
		</>
	);
};

export default LatestNewsPage;
