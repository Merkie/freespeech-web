import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import api from '@/lib/api';
import AuthShell from './AuthShell';

export default function LoginEmail() {
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');

	const submitLogin = async () => {
		const data = await api.auth.email.login({ email, password });

		if (data.token) {
			window.localStorage.setItem('token', data.token);
			navigate('/app/dashboard/projects');
		} else if (data.error) {
			setError(data.error);
		} else {
			setError('An unknown error occurred');
		}
	};

	return (
		<AuthShell title="Login To Free Speech">
			<input
				className="mb-4 rounded-md border border-zinc-300 p-4 text-zinc-800"
				type="text"
				placeholder="Email"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>
			<input
				className="mb-4 rounded-md border border-zinc-300 p-4 text-zinc-800"
				type="password"
				placeholder="Password (Must be at least 8 characters)"
				value={password}
				onChange={(e) => setPassword(e.target.value)}
				onKeyDown={(e) => e.key === 'Enter' && submitLogin()}
			/>
			{error && <small className="mb-4 text-red-500">{error}</small>}
			<button
				onClick={submitLogin}
				className="rounded-md bg-blue-600 p-2 text-lg font-bold text-blue-50"
			>
				Log In
			</button>
			<Link to="/register" className="mt-4 p-4 text-zinc-400">
				<span className="mr-4">{"Don't have an account?"}</span>
				<i className="bi bi-arrow-right"></i>
			</Link>
		</AuthShell>
	);
}
