'use client';

import Link from 'next/link';

const FilterErrorPage = ({ error }) => {
	return (
		<div id='error'>
			<h1>Something went wrong.</h1>
			<p>{error.message}</p>
			<Link href='/archive'>Back to archive</Link>
		</div>
	);
};

export default FilterErrorPage;
