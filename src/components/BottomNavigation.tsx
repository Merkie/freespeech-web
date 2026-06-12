import { Link, useLocation } from 'react-router';
import { cn } from '@/lib/cn';
import { useAppStore } from '@/lib/stores';

export default function BottomNavigation() {
	const location = useLocation();
	const editingTiles = useAppStore((s) => s.editingTiles);
	const setEditingTiles = useAppStore((s) => s.setEditingTiles);
	const setTileBeingEdited = useAppStore((s) => s.setTileBeingEdited);
	const localSettings = useAppStore((s) => s.localSettings);

	const onDashboard = location.pathname.startsWith('/app/dashboard');

	const exitEditMode = () => {
		setEditingTiles(false);
		setTileBeingEdited(null);
	};

	return (
		<div className="flex gap-2 border border-x-0 border-b-0 border-zinc-700 bg-zinc-900 p-2 text-[25px] font-light text-zinc-100">
			<Link
				onClick={exitEditMode}
				className={cn('flex-1 rounded-md p-1 text-center transition-colors', {
					'bg-zinc-800': !onDashboard && !editingTiles
				})}
				to={`/app/project/${localSettings.lastVisitedProjectId}`}
			>
				<i className="bi bi-house-fill"></i>
			</Link>

			{/* Tile editing ships in the next slice of the port. */}
			<button
				title="Editing is coming in the full port"
				className={cn('flex-1 rounded-md p-1 text-center transition-colors', {
					'bg-zinc-800': !onDashboard && editingTiles
				})}
				disabled
			>
				<i className="bi bi-pencil-fill"></i>
			</button>

			<Link
				to="/app/dashboard/projects"
				className={cn('flex-1 rounded-md p-1 text-center transition-colors', {
					'bg-zinc-800': onDashboard,
					'pointer-events-none opacity-50': editingTiles
				})}
			>
				<i className="bi bi-gear-fill"></i>
			</Link>
		</div>
	);
}
