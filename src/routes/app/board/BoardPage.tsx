import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import api from '@/lib/api';
import { useAppStore } from '@/lib/stores';
import type { Project, Tile, TilePage as TilePageType } from '@/lib/types';
import Loader from '@/components/Loader';
import SentenceBuilder from '@/components/SentenceBuilder';
import TilePage from '@/components/TilePage';
import PageHeader from './PageHeader';

type BoardData = {
	page: TilePageType;
	project: Project;
	isHomePage: boolean;
};

export default function BoardPage() {
	const { projectId, pageId } = useParams<{ projectId: string; pageId: string }>();
	const navigate = useNavigate();

	const editingTiles = useAppStore((s) => s.editingTiles);
	const localSettings = useAppStore((s) => s.localSettings);
	const updateLocalSettings = useAppStore((s) => s.updateLocalSettings);
	const setSentence = useAppStore((s) => s.setSentence);

	const [data, setData] = useState<BoardData | null>(null);

	const containerRef = useRef<HTMLDivElement>(null);
	const [containerHeight, setContainerHeight] = useState(0);

	useEffect(() => {
		let cancelled = false;

		api.project.viewPage(projectId!, pageId!).then(({ page, isHomePage }) => {
			if (cancelled) return;
			if (!page || !page.tilePage || !page.project) {
				navigate('/app/dashboard/projects', { replace: true });
				return;
			}
			setData({ page: page.tilePage, project: page.project, isHomePage });
		});

		return () => {
			cancelled = true;
		};
	}, [projectId, pageId, navigate]);

	useEffect(() => {
		if (!data) return;
		updateLocalSettings({ lastVisitedProjectId: projectId, lastVisitedPageId: data.page.id });
		setSentence([]);
		document.title = `${data.page.name} | FreeSpeechAAC`;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [data?.page.id]);

	useEffect(() => {
		const element = containerRef.current;
		if (!element) return;
		const observer = new ResizeObserver(() => setContainerHeight(element.clientHeight));
		observer.observe(element);
		return () => observer.disconnect();
	}, [data]);

	const organizedTiles = useMemo(() => {
		if (!data) return [];
		return data.page.tiles.reduce((acc: Tile[][], tile: Tile) => {
			acc[tile.page] = acc[tile.page] || [];
			acc[tile.page].push(tile);
			return acc;
		}, []);
	}, [data]);

	if (!data) return <Loader />;

	return (
		<>
			<PageHeader page={data.page} />

			{!editingTiles && localSettings.sentenceBuilder && <SentenceBuilder />}

			<div ref={containerRef} className="relative flex-1 bg-zinc-100">
				<div className="absolute w-full overflow-auto" style={{ height: `${containerHeight}px` }}>
					{containerHeight > 0 &&
						organizedTiles.map((pageTiles, pageIndex) => (
							<TilePage
								key={pageIndex}
								containerHeight={containerHeight}
								subpage={pageIndex}
								tiles={pageTiles ?? []}
								columns={data.project.columns}
								rows={data.project.rows}
								projectId={data.project.id}
							/>
						))}
				</div>
			</div>
		</>
	);
}
