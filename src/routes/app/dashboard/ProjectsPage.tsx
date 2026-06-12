import { useEffect, useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import api from '@/lib/api';
import { useAppStore } from '@/lib/stores';
import type { Project } from '@/lib/types';
import Loader from '@/components/Loader';
import ProjectCard from './ProjectCard';
import SearchBar from './SearchBar';

export default function ProjectsPage() {
	const lastVisitedProjectId = useAppStore((s) => s.localSettings.lastVisitedProjectId);
	const [projects, setProjects] = useState<Project[] | null>(null);
	const [query, setQuery] = useState('');

	useEffect(() => {
		api.project.list().then(({ projects }) => setProjects(projects ?? []));
	}, []);

	const visibleProjects = useMemo(() => {
		if (!projects) return [];

		const searched = query
			? new Fuse(projects, { keys: ['name', 'description'] }).search(query).map((r) => r.item)
			: projects;

		return [...searched].sort((a, b) => {
			if (a.id === lastVisitedProjectId) return -1;
			if (b.id === lastVisitedProjectId) return 1;
			return 0;
		});
	}, [projects, query, lastVisitedProjectId]);

	if (!projects) return <Loader />;

	return (
		<>
			<SearchBar query={query} setQuery={setQuery}>
				{/* Project creation/management ships in the next slice of the port. */}
				<button
					title="Coming in the full port"
					disabled
					className="hidden rounded-md border border-blue-500 bg-blue-600 p-2 px-4 text-sm text-blue-50 sm:block"
				>
					<i className="bi bi-plus-lg" /> Create New Project
				</button>
				<button
					title="Coming in the full port"
					disabled
					className="hidden rounded-md border border-zinc-600 bg-zinc-700 p-2 px-4 text-sm text-zinc-50 sm:block"
				>
					<i className="bi bi-gear" /> Manage Projects
				</button>
			</SearchBar>
			<div className="m-8 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
				{visibleProjects.map((project, index) => (
					<div
						key={project.id}
						className="fly-in"
						style={{ animationDelay: `${(index + 1) * 100}ms` }}
					>
						<ProjectCard project={project} />
					</div>
				))}
			</div>
		</>
	);
}
