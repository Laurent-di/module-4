import { DUMMY_NEWS } from '@/dummy-news';
import { notFound } from 'next/navigation';

const NewsDetailPage = async ({ params }) => {
	const newsSlug = await params;
	const news = DUMMY_NEWS.find((news) => news.slug === newsSlug.slug);

	if (!news) {
		return notFound();
	}

	return (
		<article className='news-article'>
			<header>
				<img src={`/images/news/${news.image}`} alt={news.title} />
				<h1>News Detail Page {news.title}</h1>
				<time>{news.date}</time>
			</header>
			<p>{news.content}</p>
		</article>
	);
};

export default NewsDetailPage;
