import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAppStore } from '@/lib/stores';

export default function AppIndex() {
	const navigate = useNavigate();
	const { lastVisitedProjectId, lastVisitedPageId } = useAppStore((s) => s.localSettings);

	useEffect(() => {
		if (lastVisitedProjectId && lastVisitedPageId) {
			navigate(`/app/project/${lastVisitedProjectId}/${lastVisitedPageId}`, { replace: true });
		} else {
			navigate('/app/dashboard/projects', { replace: true });
		}
	}, [navigate, lastVisitedProjectId, lastVisitedPageId]);

	return <div></div>;
}
