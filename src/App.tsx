import { Navigate, Route, Routes } from 'react-router';
import Login from './routes/auth/Login';
import LoginEmail from './routes/auth/LoginEmail';
import Register from './routes/auth/Register';
import RegisterEmail from './routes/auth/RegisterEmail';
import OAuthGoogle from './routes/auth/OAuthGoogle';
import AppLayout from './routes/app/AppLayout';
import AppIndex from './routes/app/AppIndex';
import DashboardLayout from './routes/app/dashboard/DashboardLayout';
import ProjectsPage from './routes/app/dashboard/ProjectsPage';
import BoardPage from './routes/app/board/BoardPage';
import ProjectRedirect from './routes/app/board/ProjectRedirect';

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/app" replace />} />
			<Route path="/login" element={<Login />} />
			<Route path="/login/email" element={<LoginEmail />} />
			<Route path="/register" element={<Register />} />
			<Route path="/register/email" element={<RegisterEmail />} />
			<Route path="/oauth/google" element={<OAuthGoogle />} />
			<Route path="/app" element={<AppLayout />}>
				<Route index element={<AppIndex />} />
				<Route path="dashboard" element={<DashboardLayout />}>
					<Route index element={<Navigate to="projects" replace />} />
					<Route path="projects" element={<ProjectsPage />} />
				</Route>
				<Route path="project/:projectId" element={<ProjectRedirect />} />
				<Route path="project/:projectId/:pageId" element={<BoardPage />} />
			</Route>
		</Routes>
	);
}
