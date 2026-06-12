export default function Loader() {
	return (
		<main className="fade-in fixed left-0 top-0 z-40 grid h-screen w-screen place-items-center bg-[rgba(0,0,0,0.5)]">
			<div className="dot-spinner">
				{Array.from({ length: 8 }, (_, i) => (
					<div key={i} className="dot-spinner__dot" />
				))}
			</div>
		</main>
	);
}
