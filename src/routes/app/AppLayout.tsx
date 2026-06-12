import { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router';
import api from '@/lib/api';
import { useAppStore } from '@/lib/stores';
import BottomNavigation from '@/components/BottomNavigation';
import Loader from '@/components/Loader';

export default function AppLayout() {
	const navigate = useNavigate();
	const user = useAppStore((s) => s.user);
	const setUser = useAppStore((s) => s.setUser);
	const [loading, setLoading] = useState(!user);

	useEffect(() => {
		if (user) return;

		const token = localStorage.getItem('token');
		if (!token) {
			navigate('/login', { replace: true });
			return;
		}

		api.auth
			.me()
			.then((response) => {
				if (response.user) {
					setUser(response.user);
				} else {
					navigate('/login', { replace: true });
				}
			})
			.catch(() => navigate('/login', { replace: true }))
			.finally(() => setLoading(false));
	}, [user, navigate, setUser]);

	if (loading) return <Loader />;
	if (!user) return null;

	return (
		<main className="flex h-dvh flex-col">
			<div className="relative flex-1 overflow-hidden">
				<div className="absolute left-0 top-0 flex max-h-full min-h-full w-full flex-col">
					<Outlet />
				</div>
			</div>
			<BottomNavigation />
		</main>
	);
}
