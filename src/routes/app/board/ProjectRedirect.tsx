import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import api from '@/lib/api';
import Loader from '@/components/Loader';

/** /app/project/:projectId — resolve the project's home page and redirect to it. */
export default function ProjectRedirect() {
	const { projectId } = useParams<{ projectId: string }>();
	const navigate = useNavigate();

	useEffect(() => {
		api.project.view(projectId!).then(({ project }) => {
			if (project?.homePageId) {
				navigate(`/app/project/${projectId}/${project.homePageId}`, { replace: true });
			} else {
				navigate('/app/dashboard/projects', { replace: true });
			}
		});
	}, [projectId, navigate]);

	return <Loader />;
}
