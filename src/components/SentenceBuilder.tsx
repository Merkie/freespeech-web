import { useState } from 'react';
import { useAppStore } from '@/lib/stores';
import { speakText } from '@/lib/speak';
import TileComponent from './Tile';
import SynthesisLoader from './SynthesisLoader';

export default function SentenceBuilder() {
	const sentence = useAppStore((s) => s.sentence);
	const setSentence = useAppStore((s) => s.setSentence);
	const voiceEngineStatus = useAppStore((s) => s.voiceEngineStatus);
	const enableSentenceCopyButton = useAppStore((s) => s.enableSentenceCopyButton);
	const [copied, setCopied] = useState(false);

	return (
		<div className="relative flex min-h-[100px] items-center gap-2 overflow-hidden rounded-md border-b border-zinc-200 bg-zinc-50 p-2">
			{voiceEngineStatus === 'synthesizing' && (
				<div className="fade-in absolute left-0 top-0 z-20 grid h-full w-full place-items-center bg-[rgba(0,0,0,0.5)]">
					<SynthesisLoader />
				</div>
			)}
			<div className="flex h-full flex-1 items-center gap-2 overflow-x-auto">
				{sentence.map((tile, index) => (
					<button
						key={`${tile.id}-${index}`}
						onClick={() => setSentence(sentence.filter((_, i) => i !== index))}
					>
						<div className="grid h-[70px] w-[100px] grid-cols-1 grid-rows-1">
							<TileComponent noInteraction tile={tile} />
						</div>
					</button>
				))}
			</div>
			<div className="flex h-full items-center gap-2">
				{enableSentenceCopyButton && (
					<button
						onClick={() => {
							const text = sentence.map((tile) => tile.text).join(' ');
							navigator.clipboard.writeText(text);
							setCopied(true);
							setTimeout(() => setCopied(false), 2000);
						}}
						className={`grid h-[80px] w-[80px] place-items-center rounded-md text-green-50 transition-all ${copied ? 'bg-green-400' : 'bg-green-500'}`}
					>
						<div className="relative">
							<i className="bi bi-clipboard text-4xl" />
							<i
								className={`bi bi-check absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl ${copied ? 'scale-100' : 'scale-0'} transition-all`}
							/>
						</div>
					</button>
				)}

				<button
					onClick={() => speakText(sentence.map((tile) => tile.text).join(' '))}
					className="grid h-[80px] w-[80px] place-items-center rounded-md bg-blue-500 text-blue-50"
				>
					<i className="bi bi-volume-up-fill text-4xl" />
				</button>
				<button
					onClick={() => setSentence([])}
					className="grid h-[80px] w-[80px] place-items-center rounded-md bg-red-500 text-blue-50"
				>
					<i className="bi bi-trash-fill text-4xl" />
				</button>
			</div>
		</div>
	);
}
