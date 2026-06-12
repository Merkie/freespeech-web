import type { ReactNode } from 'react';

export default function SearchBar({
	query,
	setQuery,
	children
}: {
	query: string;
	setQuery: (query: string) => void;
	children?: ReactNode;
}) {
	return (
		<div className="mb-2 flex items-center gap-2 border-b border-zinc-300 p-2">
			<div className="flex flex-1 items-center gap-2 rounded-md border border-zinc-300 bg-zinc-200 p-1 px-4 text-sm">
				<i className="bi bi-search" />
				<input
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder="Search..."
					type="text"
					className="flex-1 bg-transparent p-1 outline-none"
				/>
			</div>
			{children}
		</div>
	);
}
