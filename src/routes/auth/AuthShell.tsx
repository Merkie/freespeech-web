import type { ReactNode } from 'react';

/** Shared centered-card layout for the login/register pages. */
export default function AuthShell({ title, children }: { title: string; children: ReactNode }) {
	return (
		<main className="grid h-screen place-items-center bg-zinc-100">
			<div className="flex w-full max-w-[800px] flex-col gap-16">
				<div className="text-center">
					<h1 className="text-4xl font-bold text-zinc-900">{title}</h1>
				</div>
				<div className="flex flex-col border-y border-zinc-200 bg-zinc-50 p-4 sm:rounded-md sm:border">
					{children}
				</div>
			</div>
		</main>
	);
}
