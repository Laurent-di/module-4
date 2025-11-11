'use client';

import { DUMMY_NEWS } from '@/dummy-news';
import { notFound } from 'next/navigation';
import { useRouter } from 'next/navigation';

const InterceptedImagePage = async ({ params }) => {
	const router = useRouter();

	const newsItemSlug = await params;
	const newsItem = DUMMY_NEWS.find((news) => news.slug === newsItemSlug.slug);

	if (!newsItem) {
		return notFound();
	}

	const closeModal = () => {
		router.back();
	};

	return (
		<>
			<div className='modal-backdrop' onClick={closeModal} />
			<dialog className='modal' open>
				<div className='fullscreen-image'>
					<img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
				</div>
			</dialog>
		</>
	);
};

export default InterceptedImagePage;
