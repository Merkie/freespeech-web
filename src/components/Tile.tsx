import { useRef, useState, useLayoutEffect } from 'react';
import { speakText } from '@/lib/speak';
import { useAppStore } from '@/lib/stores';
import type { Tile } from '@/lib/types';

export default function TileComponent({
	tile,
	noInteraction = false
}: {
	tile: Tile;
	noInteraction?: boolean;
}) {
	const editingTiles = useAppStore((s) => s.editingTiles);
	const tileBeingEdited = useAppStore((s) => s.tileBeingEdited);
	const localSettings = useAppStore((s) => s.localSettings);
	const sentence = useAppStore((s) => s.sentence);
	const setSentence = useAppStore((s) => s.setSentence);

	const textContainerRef = useRef<HTMLDivElement>(null);
	const [textContainerHeight, setTextContainerHeight] = useState(0);

	useLayoutEffect(() => {
		const element = textContainerRef.current;
		if (!element) return;
		const observer = new ResizeObserver(() => setTextContainerHeight(element.clientHeight));
		observer.observe(element);
		return () => observer.disconnect();
	}, [tile.image]);

	const handleInteraction = () => {
		if (editingTiles) return;

		if (localSettings.speakOnTap) {
			speakText(tile.text);
		}
		if (localSettings.sentenceBuilder && !tile.navigation) {
			setSentence([...sentence, tile]);
		}
	};

	return (
		<div
			className={`group relative h-full w-full transition-opacity ${editingTiles && tileBeingEdited && tileBeingEdited.id !== tile.id ? 'opacity-40' : ''}`}
		>
			<button
				onClick={noInteraction ? undefined : handleInteraction}
				style={{
					backgroundColor: tile.backgroundColor,
					borderColor: tile.borderColor,
					...(tile.image ? { gridTemplateRows: '25% 75%' } : {})
				}}
				className={`absolute left-0 top-0 h-full w-full overflow-hidden rounded-md border ${
					tile.image ? 'grid grid-cols-1 grid-rows-2' : 'grid place-items-center'
				}`}
			>
				{tile.image ? (
					<>
						<div ref={textContainerRef} className="relative h-full w-full">
							<div className="absolute left-0 top-0 flex h-full w-full items-center justify-center">
								<p
									style={{ fontSize: `${Math.max(3, Math.floor(textContainerHeight * 0.7))}px` }}
									className="flex-1 truncate px-2 text-center"
								>
									{tile.displayText || tile.text}
								</p>
							</div>
						</div>
						<img
							src={tile.image}
							loading="lazy"
							className="h-full w-full object-contain"
							alt="Tile media"
						/>
					</>
				) : (
					<p className="w-full truncate text-[2vw]">{tile.displayText || tile.text}</p>
				)}
			</button>
			{tile.navigation && (
				<div
					style={{ backgroundColor: tile.backgroundColor, borderColor: tile.borderColor }}
					className="absolute -top-1 left-0 h-[10px] w-[50%] rounded-t-md border border-b-0 brightness-100 group-hover:brightness-105 group-active:brightness-100"
				/>
			)}
		</div>
	);
}
