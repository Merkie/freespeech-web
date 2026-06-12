import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import api from '@/lib/api';
import AuthShell from './AuthShell';

export default function RegisterEmail() {
	const navigate = useNavigate();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [error, setError] = useState('');

	const submitRegistration = async () => {
		if (password !== confirmPassword) {
			setError('Passwords do not match.');
			return;
		}

		const data = await api.auth.email.register({ email, name, password });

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
		<AuthShell title="Create a Free Speech Account">
			<input
				className="mb-4 rounded-md border border-zinc-300 p-4 text-zinc-800"
				type="text"
				placeholder="Name"
				value={name}
				onChange={(e) => setName(e.target.value)}
			/>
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
			/>
			<input
				className="mb-4 rounded-md border border-zinc-300 p-4 text-zinc-800"
				type="password"
				placeholder="Confirm Password"
				value={confirmPassword}
				onChange={(e) => setConfirmPassword(e.target.value)}
			/>
			{error && <small className="mb-4 text-red-500">{error}</small>}
			<button
				onClick={submitRegistration}
				className="rounded-md bg-blue-600 p-2 text-lg font-bold text-blue-50"
			>
				Create Account
			</button>
			<Link to="/login" className="mt-4 p-4 text-zinc-400">
				<span className="mr-4">Already have an account?</span>
				<i className="bi bi-arrow-right"></i>
			</Link>
		</AuthShell>
	);
}
