import type { TilePage } from '@/lib/types';

export default function PageHeader({ page }: { page: TilePage }) {
	return (
		<div className="relative h-14 bg-zinc-900 p-2 font-light text-zinc-100">
			<p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{page.name}</p>
		</div>
	);
}
