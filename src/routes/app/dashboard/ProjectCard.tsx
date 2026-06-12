import { Link } from 'react-router';
import { useAppStore } from '@/lib/stores';
import { R2_URL } from '@/lib/api/util';
import type { Project } from '@/lib/types';

export default function ProjectCard({ project }: { project: Project }) {
	const lastVisitedProjectId = useAppStore((s) => s.localSettings.lastVisitedProjectId);

	const selected = lastVisitedProjectId === project.id;
	const projectUrl = project.homePageId
		? `/app/project/${project.id}/${project.homePageId}`
		: `/app/project/${project.id}`;

	return (
		<div className="relative">
			<Link
				to={projectUrl}
				className={`relative flex h-fit w-full flex-col gap-4 rounded-lg border border-zinc-300 bg-zinc-200 p-2 shadow-sm ${selected ? 'border-blue-200 ring-4 ring-blue-200 ring-offset-2 ring-offset-zinc-100' : ''}`}
			>
				<img
					src={`${R2_URL}${project.imageUrl}`}
					className="aspect-video w-full rounded-md bg-zinc-100 object-cover p-1 text-zinc-100"
					alt="preview"
					width={100}
				/>
				<div className="flex w-full items-center gap-2 text-lg">
					<p className="flex-1 truncate whitespace-nowrap">{project.name}</p>
					{selected && (
						<div className="rounded-md bg-blue-500 p-1 px-2 text-sm font-bold text-white shadow-md">
							SELECTED
						</div>
					)}
				</div>
				{selected && (
					<div className="pointer-events-none absolute left-0 top-0 h-full w-full bg-blue-200/[20%]"></div>
				)}
			</Link>
		</div>
	);
}
