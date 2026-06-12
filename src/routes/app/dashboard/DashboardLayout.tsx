import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { useAppStore } from '@/lib/stores';
import { R2_URL } from '@/lib/api/util';

const links = [
	{
		name: 'Your Projects',
		icon: 'grid',
		path: '/app/dashboard/projects'
	},
	{
		name: 'Application Settings',
		icon: 'sliders',
		path: '/app/dashboard/settings'
	},
	{
		name: 'Voice Settings',
		path: '/app/dashboard/settings/voice',
		hidden: true
	},
	{
		name: 'Behavior Settings',
		path: '/app/dashboard/settings/behavior',
		hidden: true
	},
	{
		name: 'Your Profile',
		path: '/app/dashboard/profile',
		hidden: true
	}
];

export default function DashboardLayout() {
	const location = useLocation();
	const user = useAppStore((s) => s.user)!;

	useEffect(() => {
		const active = links.find((link) => link.path.startsWith(location.pathname));
		document.title = `${active?.name ?? 'Dashboard'} - Dashboard`;
	}, [location.pathname]);

	const getUserInitials = () => {
		const name = user?.name;
		if (!name) return '';
		const names = name.split(' ');
		if (names.length === 1) return names[0].charAt(0);
		return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
	};

	const profileUrl = user.profileImgUrl?.startsWith('http')
		? user.profileImgUrl
		: `${R2_URL}${user.profileImgUrl}`;

	return (
		<>
			<div className="flex items-center gap-2 bg-zinc-900 font-light text-zinc-100">
				{links
					.filter((link) => !link.hidden)
					.map((link) => (
						<Link
							key={link.path}
							to={link.path}
							className={`${
								location.pathname.startsWith(link.path)
									? 'border-zinc-600'
									: 'border-zinc-900 text-zinc-500 hover:text-zinc-400'
							} flex items-center gap-4 border-b-4 p-3 px-4 transition-colors`}
						>
							<i className={`bi bi-${link.icon} text-lg`} />
							<span className="text-base">{link.name}</span>
						</Link>
					))}
				<div className="flex-1" />
				<Link to="/app/dashboard/profile" className="px-4">
					{user.profileImgUrl ? (
						<img
							src={profileUrl}
							alt="profile"
							className="h-[40px] w-[40px] rounded-full bg-white object-cover"
						/>
					) : (
						<p className="grid h-[40px] w-[40px] place-items-center rounded-full bg-blue-500 text-xs font-bold text-blue-50">
							{getUserInitials()}
						</p>
					)}
				</Link>
			</div>

			<div className="flex flex-1 flex-col overflow-hidden bg-zinc-100">
				<div className="flex-1 overflow-y-auto">
					<Outlet />
				</div>
			</div>
		</>
	);
}
