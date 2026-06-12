import { useMemo } from 'react';
import { Link } from 'react-router';
import TileComponent from './Tile';
import { useAppStore } from '@/lib/stores';
import type { Tile } from '@/lib/types';

export default function TilePage({
	tiles,
	columns,
	rows,
	projectId,
	containerHeight,
	subpage = 0
}: {
	tiles: Tile[];
	columns: number;
	rows: number;
	projectId: string;
	containerHeight: number;
	subpage?: number;
}) {
	const editingTiles = useAppStore((s) => s.editingTiles);
	const tileBeingEdited = useAppStore((s) => s.tileBeingEdited);
	const enableTileAnimations = useAppStore((s) => s.enableTileAnimations);

	// Random pop-in delays, stable per tile set
	const delays = useMemo(
		() => Object.fromEntries(tiles.map((tile) => [tile.id, Math.random() * 200])),
		[tiles]
	);

	return (
		<div
			style={{
				height: `${containerHeight}px`,
				gridTemplateColumns: `repeat(${columns}, 1fr)`,
				gridTemplateRows: `repeat(${rows}, 1fr)`
			}}
			className={`grid gap-2 p-2 ${subpage % 2 === 0 ? 'bg-zinc-100' : 'bg-zinc-200'}`}
		>
			{tiles.map((tile) => {
				const shownTile =
					editingTiles && tileBeingEdited?.id === tile.id ? tileBeingEdited : tile;
				const inner = <TileComponent tile={shownTile} />;

				return (
					<div
						key={tile.id}
						className={enableTileAnimations ? 'tile-pop' : undefined}
						style={{
							gridRow: tile.y + 1,
							gridColumn: tile.x + 1,
							...(enableTileAnimations ? { animationDelay: `${delays[tile.id]}ms` } : {})
						}}
					>
						{tile.navigation && !editingTiles ? (
							<Link to={`/app/project/${projectId}/${tile.navigation}`}>{inner}</Link>
						) : (
							inner
						)}
					</div>
				);
			})}
		</div>
	);
}
